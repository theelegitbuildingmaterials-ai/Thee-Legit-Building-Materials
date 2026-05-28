import React, { useState } from 'react'
import { productCategories, getSubcategoryById } from '../data/products'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import {
  Search, Filter, ShoppingCart, MapPin, ChevronDown, ChevronUp,
  Navigation, CheckCircle, AlertCircle, X, Plus, Minus, Info,
  Truck, Package, Star, ArrowRight, Phone
} from 'lucide-react'
import { counties, calculateDistance, formatCurrency, sendAdminNotification } from '../utils'
import { calculateProductPrice, calculateDeliveryFee } from '../data/products'
import { useGeolocation } from '../hooks/useGeolocation'

const ShopPage = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [showLocationModal, setShowLocationModal] = useState(false)
  const [locationStep, setLocationStep] = useState(1)
  const [locationData, setLocationData] = useState({
    county: '',
    town: '',
    postalAddress: '',
    landmarks: '',
    latitude: null,
    longitude: null,
    useLiveLocation: false,
  })
  const [productOptions, setProductOptions] = useState({
    quantity: 1,
    quality: '',
    color: '',
    type: '',
    size: '',
    unit: 'unit',
    customDescription: '',
  })
  const [showPricing, setShowPricing] = useState(false)
  const [showCheckout, setShowCheckout] = useState(false)
  const [checkoutStep, setCheckoutStep] = useState(1)
  const [paymentMethod, setPaymentMethod] = useState('')
  const [mpesaPhone, setMpesaPhone] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)
  const [orderComplete, setOrderComplete] = useState(false)
  const [expandedSubcategories, setExpandedSubcategories] = useState({})

  const { addToCart, cartItems } = useCart()
  const { user } = useAuth()
  const { location: gpsLocation, loading: gpsLoading, error: gpsError, getCurrentPosition } = useGeolocation()

  const filteredCategories = productCategories.filter(cat =>
    cat.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    cat.description.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleProductClick = (product) => {
    setSelectedProduct(product)
    setShowLocationModal(true)
    setLocationStep(1)
    setShowPricing(false)
    setLocationData({
      county: '', town: '', postalAddress: '', landmarks: '',
      latitude: null, longitude: null, useLiveLocation: false,
    })
    setProductOptions({
      quantity: 1, quality: '', color: '', type: '', size: '',
      unit: product.unit || 'unit', customDescription: '',
    })
  }

  const handleUseLiveLocation = async () => {
    await getCurrentPosition()
    if (gpsLocation) {
      setLocationData(prev => ({
        ...prev,
        useLiveLocation: true,
        latitude: gpsLocation.latitude,
        longitude: gpsLocation.longitude,
      }))
    }
  }

  const validateLocation = () => {
    if (!locationData.county) return false
    if (!locationData.town) return false
    if (!locationData.postalAddress) return false
    return true
  }

  const handleLocationSubmit = () => {
    if (!validateLocation()) return
    setLocationStep(2)
    setShowPricing(true)

    // Set defaults
    const product = selectedProduct
    setProductOptions(prev => ({
      ...prev,
      quality: product.qualities?.[0] || '',
      color: product.colors?.[0] || '',
      type: product.types?.[0] || '',
      size: product.sizes?.[0] || '',
      unit: product.unit || 'unit',
    }))
  }

  const getPriceBreakdown = () => {
    if (!selectedProduct || !showPricing) return null
    return calculateProductPrice(selectedProduct, {
      ...productOptions,
      location: locationData,
    })
  }

  const handleAddToCart = async () => {
    const breakdown = getPriceBreakdown()
    if (!breakdown) return

    const cartItem = {
      id: selectedProduct.id,
      name: selectedProduct.name,
      image: selectedProduct.image,
      description: selectedProduct.description,
      options: {
        ...productOptions,
        location: locationData,
        finalPrice: breakdown.unitPrice,
        totalPrice: breakdown.total,
        breakdown: breakdown.breakdown,
      },
      price: breakdown.unitPrice,
    }

    addToCart(cartItem, productOptions.quantity)

    // Notify admin of attempted purchase
    await sendAdminNotification('ADD_TO_CART', {
      user: user,
      product: selectedProduct.name,
      options: productOptions,
      location: locationData,
      total: breakdown.total,
    })

    setShowLocationModal(false)
    setSelectedProduct(null)
  }

  const handleCheckout = () => {
    setShowLocationModal(false)
    setShowCheckout(true)
    setCheckoutStep(1)
    setPaymentMethod('')
    setMpesaPhone(user?.phoneNumber || '')
  }

  const processPayment = async () => {
    setIsProcessing(true)

    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 3000))

    const orderDetails = {
      orderId: `TLBM-${Date.now()}`,
      user: user,
      items: cartItems,
      total: cartItems.reduce((sum, item) => sum + (item.options?.totalPrice || item.price * item.quantity), 0),
      paymentMethod,
      mpesaPhone: paymentMethod === 'mpesa' ? mpesaPhone : null,
      timestamp: new Date().toISOString(),
    }

    // Notify admin of purchase
    await sendAdminNotification('PURCHASE_COMPLETE', orderDetails)

    setIsProcessing(false)
    setOrderComplete(true)
  }

  const toggleSubcategory = (catId, subId) => {
    setExpandedSubcategories(prev => ({
      ...prev,
      [`${catId}-${subId}`]: !prev[`${catId}-${subId}`]
    }))
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-dark-100/50">
        <div className="max-w-7xl mx-auto section-padding py-8 lg:py-12">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h1 className="font-display text-3xl lg:text-4xl font-bold text-dark-900 mb-2">
                Building Materials <span className="text-gradient">Shop</span>
              </h1>
              <p className="text-dark-500">Browse and order premium construction materials</p>
            </div>
            <div className="relative max-w-md w-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-400" />
              <input
                type="text"
                placeholder="Search materials..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="input-field pl-12 w-full"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="max-w-7xl mx-auto section-padding py-8 lg:py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCategories.map((category) => (
            <div key={category.id} className="card group cursor-pointer" onClick={() => handleProductClick(category)}>
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-950/60 to-transparent" />
                <div className="absolute top-4 right-4">
                  <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-dark-700 text-xs font-semibold rounded-full">
                    From {formatCurrency(category.basePrice)}
                  </span>
                </div>
                {category.subcategories && (
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex flex-wrap gap-1.5">
                      {category.subcategories.map(sub => (
                        <span key={sub.id} className="px-2 py-0.5 bg-brand-500/80 text-white text-[10px] font-medium rounded-full">
                          {sub.name}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              <div className="p-5">
                <h3 className="font-display text-xl font-bold text-dark-900 mb-2 group-hover:text-brand-600 transition-colors">
                  {category.name}
                </h3>
                <p className="text-dark-500 text-sm mb-4 line-clamp-2">{category.description}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-dark-400">
                    <Package className="w-4 h-4" />
                    <span>Sold per {category.unit}</span>
                  </div>
                  <button className="flex items-center gap-1.5 text-brand-600 font-semibold text-sm group-hover:gap-2.5 transition-all">
                    Select <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Location & Product Modal */}
      {showLocationModal && selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-dark-950/60 backdrop-blur-sm" onClick={() => setShowLocationModal(false)} />
          <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto animate-scale-in">
            {/* Modal Header */}
            <div className="sticky top-0 bg-white border-b border-dark-100/50 px-6 py-4 flex items-center justify-between z-10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 gradient-orange rounded-xl flex items-center justify-center">
                  <Package className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-dark-900">{selectedProduct.name}</h3>
                  <p className="text-xs text-dark-500">Step {locationStep} of 2</p>
                </div>
              </div>
              <button
                onClick={() => setShowLocationModal(false)}
                className="p-2 hover:bg-dark-100 rounded-xl transition-colors"
              >
                <X className="w-5 h-5 text-dark-500" />
              </button>
            </div>

            <div className="p-6">
              {/* Step 1: Location */}
              {locationStep === 1 && (
                <div className="space-y-6">
                  <div className="bg-brand-50 rounded-xl p-4 border border-brand-100">
                    <div className="flex items-start gap-3">
                      <Info className="w-5 h-5 text-brand-600 mt-0.5 shrink-0" />
                      <div>
                        <p className="text-sm font-semibold text-brand-800">Delivery Location Required</p>
                        <p className="text-xs text-brand-600 mt-1">
                          We need your delivery location to calculate accurate pricing and delivery fees.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Live Location Button */}
                  <div className="bg-dark-50 rounded-xl p-4">
                    <button
                      onClick={handleUseLiveLocation}
                      disabled={gpsLoading}
                      className="w-full flex items-center justify-center gap-2 py-3 bg-dark-900 text-white rounded-xl hover:bg-dark-800 transition-colors font-semibold"
                    >
                      <Navigation className="w-5 h-5" />
                      {gpsLoading ? 'Getting Location...' : 'Use Live Location'}
                    </button>

                    {gpsLocation && (
                      <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                        <div className="flex items-center gap-2 text-emerald-700 text-sm">
                          <CheckCircle className="w-4 h-4" />
                          <span className="font-medium">Location captured!</span>
                        </div>
                        <p className="text-xs text-emerald-600 mt-1">
                          Lat: {gpsLocation.latitude.toFixed(6)}, Lng: {gpsLocation.longitude.toFixed(6)}
                        </p>
                      </div>
                    )}
                    {gpsError && (
                      <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-lg">
                        <div className="flex items-center gap-2 text-red-700 text-sm">
                          <AlertCircle className="w-4 h-4" />
                          <span>{gpsError}</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Manual Location Form */}
                  <div className="space-y-4">
                    <div>
                      <label className="label">County *</label>
                      <select
                        value={locationData.county}
                        onChange={(e) => setLocationData(prev => ({ ...prev, county: e.target.value }))}
                        className="input-field"
                      >
                        <option value="">Select County</option>
                        {counties.map(c => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="label">Nearest Town *</label>
                      <input
                        type="text"
                        value={locationData.town}
                        onChange={(e) => setLocationData(prev => ({ ...prev, town: e.target.value }))}
                        placeholder="e.g., Westlands, Kilimani"
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="label">Postal Address *</label>
                      <input
                        type="text"
                        value={locationData.postalAddress}
                        onChange={(e) => setLocationData(prev => ({ ...prev, postalAddress: e.target.value }))}
                        placeholder="P.O. Box or Street Address"
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="label">Local Landmarks</label>
                      <input
                        type="text"
                        value={locationData.landmarks}
                        onChange={(e) => setLocationData(prev => ({ ...prev, landmarks: e.target.value }))}
                        placeholder="e.g., Near Total Petrol Station, Next to ABC School"
                        className="input-field"
                      />
                    </div>
                  </div>

                  <button
                    onClick={handleLocationSubmit}
                    disabled={!validateLocation()}
                    className="btn-primary w-full py-4"
                  >
                    Continue to Pricing
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </button>
                </div>
              )}

              {/* Step 2: Product Options & Pricing */}
              {locationStep === 2 && showPricing && (
                <div className="space-y-6">
                  {/* Subcategories for Building Stones */}
                  {selectedProduct.subcategories && (
                    <div className="space-y-3">
                      <label className="label">Stone Type</label>
                      <div className="grid grid-cols-1 gap-2">
                        {selectedProduct.subcategories.map(sub => (
                          <button
                            key={sub.id}
                            onClick={() => setProductOptions(prev => ({ ...prev, type: sub.id }))}
                            className={`flex items-center justify-between p-4 rounded-xl border-2 transition-all text-left ${
                              productOptions.type === sub.id
                                ? 'border-brand-500 bg-brand-50'
                                : 'border-dark-200 hover:border-brand-300'
                            }`}
                          >
                            <div>
                              <p className="font-semibold text-dark-900">{sub.name}</p>
                              <p className="text-xs text-dark-500">{sub.description}</p>
                            </div>
                            {productOptions.type === sub.id && (
                              <CheckCircle className="w-5 h-5 text-brand-600" />
                            )}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Quality Selection */}
                  {selectedProduct.qualities && (
                    <div>
                      <label className="label">Quality Grade</label>
                      <div className="grid grid-cols-2 lg:grid-cols-3 gap-2">
                        {selectedProduct.qualities.map(q => (
                          <button
                            key={q}
                            onClick={() => setProductOptions(prev => ({ ...prev, quality: q }))}
                            className={`px-4 py-2.5 rounded-xl border-2 text-sm font-medium transition-all ${
                              productOptions.quality === q
                                ? 'border-brand-500 bg-brand-50 text-brand-700'
                                : 'border-dark-200 text-dark-600 hover:border-brand-300'
                            }`}
                          >
                            {q}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Color Selection */}
                  {selectedProduct.colors && selectedProduct.colors.length > 1 && (
                    <div>
                      <label className="label">Color</label>
                      <div className="flex flex-wrap gap-2">
                        {selectedProduct.colors.map(c => (
                          <button
                            key={c}
                            onClick={() => setProductOptions(prev => ({ ...prev, color: c }))}
                            className={`px-4 py-2.5 rounded-xl border-2 text-sm font-medium transition-all ${
                              productOptions.color === c
                                ? 'border-brand-500 bg-brand-50 text-brand-700'
                                : 'border-dark-200 text-dark-600 hover:border-brand-300'
                            }`}
                          >
                            {c}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Size Selection */}
                  {selectedProduct.sizes && (
                    <div>
                      <label className="label">Size</label>
                      <div className="flex flex-wrap gap-2">
                        {selectedProduct.sizes.map(s => (
                          <button
                            key={s}
                            onClick={() => setProductOptions(prev => ({ ...prev, size: s }))}
                            className={`px-4 py-2.5 rounded-xl border-2 text-sm font-medium transition-all ${
                              productOptions.size === s
                                ? 'border-brand-500 bg-brand-50 text-brand-700'
                                : 'border-dark-200 text-dark-600 hover:border-brand-300'
                            }`}
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Type Selection (for Iron Sheets & Metals) */}
                  {selectedProduct.types && !selectedProduct.subcategories && (
                    <div>
                      <label className="label">Type</label>
                      <div className="flex flex-wrap gap-2">
                        {selectedProduct.types.map(t => (
                          <button
                            key={t}
                            onClick={() => setProductOptions(prev => ({ ...prev, type: t }))}
                            className={`px-4 py-2.5 rounded-xl border-2 text-sm font-medium transition-all ${
                              productOptions.type === t
                                ? 'border-brand-500 bg-brand-50 text-brand-700'
                                : 'border-dark-200 text-dark-600 hover:border-brand-300'
                            }`}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Unit Selection for Sand/Ballast */}
                  {(selectedProduct.id === 'sand' || selectedProduct.id === 'ballast') && (
                    <div>
                      <label className="label">Purchase Unit</label>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          onClick={() => setProductOptions(prev => ({ ...prev, unit: 'unit' }))}
                          className={`p-4 rounded-xl border-2 text-center transition-all ${
                            productOptions.unit === 'unit'
                              ? 'border-brand-500 bg-brand-50'
                              : 'border-dark-200 hover:border-brand-300'
                          }`}
                        >
                          <p className="font-semibold text-dark-900">Per Tonne</p>
                          <p className="text-sm text-dark-500">{formatCurrency(selectedProduct.basePrice)}</p>
                        </button>
                        <button
                          onClick={() => setProductOptions(prev => ({ ...prev, unit: 'lorry' }))}
                          className={`p-4 rounded-xl border-2 text-center transition-all ${
                            productOptions.unit === 'lorry'
                              ? 'border-brand-500 bg-brand-50'
                              : 'border-dark-200 hover:border-brand-300'
                          }`}
                        >
                          <p className="font-semibold text-dark-900">Per Lorry</p>
                          <p className="text-sm text-dark-500">{formatCurrency(selectedProduct.altUnitPrice)}</p>
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Cement Bulk Option */}
                  {selectedProduct.id === 'cement' && (
                    <div>
                      <label className="label">Purchase Unit</label>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          onClick={() => setProductOptions(prev => ({ ...prev, unit: 'unit' }))}
                          className={`p-4 rounded-xl border-2 text-center transition-all ${
                            productOptions.unit === 'unit'
                              ? 'border-brand-500 bg-brand-50'
                              : 'border-dark-200 hover:border-brand-300'
                          }`}
                        >
                          <p className="font-semibold text-dark-900">Per Bag</p>
                          <p className="text-sm text-dark-500">{formatCurrency(selectedProduct.basePrice)}</p>
                        </button>
                        <button
                          onClick={() => setProductOptions(prev => ({ ...prev, unit: 'pallet' }))}
                          className={`p-4 rounded-xl border-2 text-center transition-all ${
                            productOptions.unit === 'pallet'
                              ? 'border-brand-500 bg-brand-50'
                              : 'border-dark-200 hover:border-brand-300'
                          }`}
                        >
                          <p className="font-semibold text-dark-900">Bulk ({selectedProduct.bulkQuantity} bags)</p>
                          <p className="text-sm text-dark-500">{formatCurrency(selectedProduct.bulkUnitPrice)}</p>
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Quantity */}
                  <div>
                    <label className="label">Quantity</label>
                    <div className="flex items-center gap-4">
                      <button
                        onClick={() => setProductOptions(prev => ({ ...prev, quantity: Math.max(1, prev.quantity - 1) }))}
                        className="w-12 h-12 rounded-xl border-2 border-dark-200 flex items-center justify-center hover:border-brand-300 transition-colors"
                      >
                        <Minus className="w-5 h-5" />
                      </button>
                      <span className="font-display text-2xl font-bold text-dark-900 w-16 text-center">
                        {productOptions.quantity}
                      </span>
                      <button
                        onClick={() => setProductOptions(prev => ({ ...prev, quantity: prev.quantity + 1 }))}
                        className="w-12 h-12 rounded-xl border-2 border-dark-200 flex items-center justify-center hover:border-brand-300 transition-colors"
                      >
                        <Plus className="w-5 h-5" />
                      </button>
                    </div>
                  </div>

                  {/* Custom Description */}
                  <div>
                    <label className="label">Describe Your Exact Requirements</label>
                    <textarea
                      value={productOptions.customDescription}
                      onChange={(e) => setProductOptions(prev => ({ ...prev, customDescription: e.target.value }))}
                      placeholder="e.g., Stone size preference, special delivery instructions, preferred color shade, material specifications..."
                      rows={3}
                      className="input-field resize-none"
                    />
                  </div>

                  {/* Price Display */}
                  {(() => {
                    const breakdown = getPriceBreakdown()
                    if (!breakdown) return null
                    return (
                      <div className="bg-dark-50 rounded-xl p-5 space-y-3">
                        <h4 className="font-semibold text-dark-900 flex items-center gap-2">
                          <Info className="w-4 h-4 text-brand-600" />
                          Price Breakdown
                        </h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-dark-500">Base Price</span>
                            <span className="font-medium">{formatCurrency(breakdown.breakdown.basePrice)}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-dark-500">Quality Multiplier</span>
                            <span className="font-medium">x{breakdown.breakdown.qualityMultiplier}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-dark-500">Location Multiplier ({locationData.county})</span>
                            <span className="font-medium">x{breakdown.breakdown.locationMultiplier}</span>
                          </div>
                          <div className="border-t border-dark-200 pt-2 flex justify-between">
                            <span className="font-semibold text-dark-900">Unit Price</span>
                            <span className="font-bold text-brand-600">{formatCurrency(breakdown.unitPrice)}</span>
                          </div>
                          <div className="flex justify-between text-lg">
                            <span className="font-bold text-dark-900">Total ({productOptions.quantity} {productOptions.unit === 'unit' ? selectedProduct.unit : productOptions.unit})</span>
                            <span className="font-bold text-brand-600">{formatCurrency(breakdown.total)}</span>
                          </div>
                        </div>
                      </div>
                    )
                  })()}

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    <button
                      onClick={handleAddToCart}
                      className="btn-secondary flex-1 py-4"
                    >
                      <ShoppingCart className="w-5 h-5 mr-2" />
                      Add to Cart
                    </button>
                    <button
                      onClick={handleCheckout}
                      className="btn-primary flex-1 py-4"
                    >
                      Checkout Now
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Checkout Modal */}
      {showCheckout && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-dark-950/60 backdrop-blur-sm" onClick={() => !isProcessing && !orderComplete && setShowCheckout(false)} />
          <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto animate-scale-in">
            {!orderComplete ? (
              <>
                <div className="sticky top-0 bg-white border-b border-dark-100/50 px-6 py-4 flex items-center justify-between z-10">
                  <h3 className="font-display text-lg font-bold text-dark-900">Checkout</h3>
                  {!isProcessing && (
                    <button onClick={() => setShowCheckout(false)} className="p-2 hover:bg-dark-100 rounded-xl">
                      <X className="w-5 h-5" />
                    </button>
                  )}
                </div>

                <div className="p-6 space-y-6">
                  {/* Order Summary */}
                  <div className="bg-dark-50 rounded-xl p-4">
                    <h4 className="font-semibold text-dark-900 mb-3">Order Summary</h4>
                    <div className="space-y-2">
                      {cartItems.map((item) => (
                        <div key={item.cartId} className="flex justify-between text-sm">
                          <span className="text-dark-600">{item.name} x{item.quantity}</span>
                          <span className="font-medium">{formatCurrency((item.options?.finalPrice || item.price) * item.quantity)}</span>
                        </div>
                      ))}
                      <div className="border-t border-dark-200 pt-2 flex justify-between font-bold text-dark-900">
                        <span>Total</span>
                        <span className="text-brand-600">{formatCurrency(cartItems.reduce((sum, item) => sum + (item.options?.finalPrice || item.price) * item.quantity, 0))}</span>
                      </div>
                    </div>
                  </div>

                  {/* Payment Method */}
                  <div>
                    <label className="label">Payment Method</label>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        onClick={() => setPaymentMethod('bank')}
                        className={`p-4 rounded-xl border-2 text-center transition-all ${
                          paymentMethod === 'bank'
                            ? 'border-brand-500 bg-brand-50'
                            : 'border-dark-200 hover:border-brand-300'
                        }`}
                      >
                        <Truck className="w-6 h-6 mx-auto mb-2 text-dark-600" />
                        <p className="font-semibold text-sm">Bank Transfer</p>
                      </button>
                      <button
                        onClick={() => setPaymentMethod('mpesa')}
                        className={`p-4 rounded-xl border-2 text-center transition-all ${
                          paymentMethod === 'mpesa'
                            ? 'border-brand-500 bg-brand-50'
                            : 'border-dark-200 hover:border-brand-300'
                        }`}
                      >
                        <Phone className="w-6 h-6 mx-auto mb-2 text-dark-600" />
                        <p className="font-semibold text-sm">M-Pesa</p>
                      </button>
                    </div>
                  </div>

                  {/* M-Pesa Form */}
                  {paymentMethod === 'mpesa' && (
                    <div className="animate-fade-in">
                      <label className="label">M-Pesa Phone Number</label>
                      <input
                        type="tel"
                        value={mpesaPhone}
                        onChange={(e) => setMpesaPhone(e.target.value)}
                        placeholder="e.g., 0721490724"
                        className="input-field"
                      />
                      <p className="text-xs text-dark-400 mt-2">
                        You will receive an STK push on your phone to enter your M-Pesa PIN.
                      </p>
                    </div>
                  )}

                  {/* Bank Transfer Info */}
                  {paymentMethod === 'bank' && (
                    <div className="animate-fade-in bg-brand-50 rounded-xl p-4 border border-brand-100">
                      <p className="font-semibold text-brand-800 mb-2">Bank Transfer Details</p>
                      <div className="space-y-1 text-sm text-brand-700">
                        <p>Bank: Kenya Commercial Bank (KCB)</p>
                        <p>Account Name: Thee Legit Building Materials</p>
                        <p>Account Number: 1234567890</p>
                        <p>Branch: Nairobi CBD</p>
                      </div>
                      <p className="text-xs text-brand-600 mt-3">
                        Please use your Order ID as the reference. Your order will be processed once payment is confirmed.
                      </p>
                    </div>
                  )}

                  <button
                    onClick={processPayment}
                    disabled={!paymentMethod || isProcessing || (paymentMethod === 'mpesa' && !mpesaPhone)}
                    className="btn-primary w-full py-4"
                  >
                    {isProcessing ? (
                      <span className="flex items-center gap-2">
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        {paymentMethod === 'mpesa' ? 'Sending STK Push...' : 'Processing...'}
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        Complete Order
                        <ArrowRight className="w-5 h-5" />
                      </span>
                    )}
                  </button>
                </div>
              </>
            ) : (
              <div className="p-8 text-center">
                <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="w-10 h-10 text-emerald-600" />
                </div>
                <h3 className="font-display text-2xl font-bold text-dark-900 mb-2">Order Placed Successfully!</h3>
                <p className="text-dark-500 mb-6">
                  Your order has been received and is being processed. You will receive a confirmation call shortly.
                </p>
                <div className="bg-dark-50 rounded-xl p-4 mb-6">
                  <p className="text-sm text-dark-500">Order ID</p>
                  <p className="font-display text-xl font-bold text-brand-600">TLBM-{Date.now().toString(36).toUpperCase()}</p>
                </div>
                <button
                  onClick={() => { setShowCheckout(false); setOrderComplete(false); }}
                  className="btn-primary"
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default ShopPage
