import React, { useState } from 'react'
import { useCart } from '../../context/CartContext'
import { useAuth } from '../../context/AuthContext'
import { X, Plus, Minus, Trash2, ShoppingBag, MapPin, ArrowRight, CheckCircle } from 'lucide-react'
import { formatCurrency, sendAdminNotification } from '../../utils'

const CartDrawer = () => {
  const { cartItems, cartTotal, isCartOpen, setIsCartOpen, updateQuantity, removeFromCart, clearCart } = useCart()
  const { user } = useAuth()
  const [showCheckout, setShowCheckout] = useState(false)
  const [checkoutStep, setCheckoutStep] = useState(1)
  const [paymentMethod, setPaymentMethod] = useState('')
  const [mpesaPhone, setMpesaPhone] = useState(user?.phoneNumber || '')
  const [isProcessing, setIsProcessing] = useState(false)
  const [orderComplete, setOrderComplete] = useState(false)

  const handleCheckout = () => {
    setShowCheckout(true)
    setCheckoutStep(1)
  }

  const processPayment = async () => {
    setIsProcessing(true)
    await new Promise(resolve => setTimeout(resolve, 3000))

    const orderDetails = {
      orderId: `TLBM-${Date.now()}`,
      user: user,
      items: cartItems,
      total: cartTotal,
      paymentMethod,
      mpesaPhone: paymentMethod === 'mpesa' ? mpesaPhone : null,
      timestamp: new Date().toISOString(),
    }

    await sendAdminNotification('CART_CHECKOUT_COMPLETE', orderDetails)
    setIsProcessing(false)
    setOrderComplete(true)
    clearCart()
  }

  return (
    <>
      {/* Cart Overlay */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50">
          <div className="absolute inset-0 bg-dark-950/50 backdrop-blur-sm" onClick={() => setIsCartOpen(false)} />
          <div className="absolute right-0 top-0 bottom-0 w-full max-w-md bg-white shadow-2xl animate-slide-down">
            {!showCheckout ? (
              <>
                {/* Cart Header */}
                <div className="sticky top-0 bg-white border-b border-dark-100/50 px-6 py-4 flex items-center justify-between z-10">
                  <div className="flex items-center gap-3">
                    <ShoppingBag className="w-6 h-6 text-brand-600" />
                    <div>
                      <h3 className="font-display text-lg font-bold text-dark-900">Your Cart</h3>
                      <p className="text-xs text-dark-500">{cartItems.length} items</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="p-2 hover:bg-dark-100 rounded-xl transition-colors"
                  >
                    <X className="w-5 h-5 text-dark-500" />
                  </button>
                </div>

                {/* Cart Items */}
                <div className="flex-1 overflow-y-auto p-6" style={{ maxHeight: 'calc(100vh - 200px)' }}>
                  {cartItems.length === 0 ? (
                    <div className="text-center py-12">
                      <ShoppingBag className="w-16 h-16 text-dark-200 mx-auto mb-4" />
                      <p className="text-dark-500 font-medium">Your cart is empty</p>
                      <p className="text-dark-400 text-sm mt-1">Add items to get started</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {cartItems.map((item) => (
                        <div key={item.cartId} className="bg-dark-50 rounded-xl p-4">
                          <div className="flex gap-4">
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-20 h-20 rounded-lg object-cover shrink-0"
                            />
                            <div className="flex-1 min-w-0">
                              <h4 className="font-semibold text-dark-900 text-sm truncate">{item.name}</h4>
                              <div className="text-xs text-dark-500 mt-1 space-y-0.5">
                                {item.options?.quality && <p>Quality: {item.options.quality}</p>}
                                {item.options?.color && <p>Color: {item.options.color}</p>}
                                {item.options?.type && <p>Type: {item.options.type}</p>}
                                {item.options?.size && <p>Size: {item.options.size}</p>}
                              </div>
                              <div className="flex items-center justify-between mt-2">
                                <div className="flex items-center gap-2">
                                  <button
                                    onClick={() => updateQuantity(item.cartId, item.quantity - 1)}
                                    className="w-7 h-7 rounded-lg bg-white border border-dark-200 flex items-center justify-center hover:border-brand-300"
                                  >
                                    <Minus className="w-3 h-3" />
                                  </button>
                                  <span className="font-semibold text-sm w-6 text-center">{item.quantity}</span>
                                  <button
                                    onClick={() => updateQuantity(item.cartId, item.quantity + 1)}
                                    className="w-7 h-7 rounded-lg bg-white border border-dark-200 flex items-center justify-center hover:border-brand-300"
                                  >
                                    <Plus className="w-3 h-3" />
                                  </button>
                                </div>
                                <span className="font-bold text-brand-600 text-sm">
                                  {formatCurrency((item.options?.finalPrice || item.price) * item.quantity)}
                                </span>
                              </div>
                            </div>
                            <button
                              onClick={() => removeFromCart(item.cartId)}
                              className="p-2 hover:bg-red-50 rounded-lg text-dark-400 hover:text-red-500 transition-colors self-start"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                          {item.options?.customDescription && (
                            <div className="mt-2 pt-2 border-t border-dark-200/50">
                              <p className="text-xs text-dark-500 italic">"{item.options.customDescription}"</p>
                            </div>
                          )}
                          {item.options?.location && (
                            <div className="mt-2 pt-2 border-t border-dark-200/50 flex items-center gap-1.5 text-xs text-dark-500">
                              <MapPin className="w-3 h-3" />
                              {item.options.location.county}, {item.options.location.town}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Cart Footer */}
                {cartItems.length > 0 && (
                  <div className="sticky bottom-0 bg-white border-t border-dark-100/50 p-6 space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-dark-600">Subtotal</span>
                      <span className="font-display text-xl font-bold text-dark-900">{formatCurrency(cartTotal)}</span>
                    </div>
                    <button
                      onClick={handleCheckout}
                      className="btn-primary w-full py-4"
                    >
                      Proceed to Checkout
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </button>
                  </div>
                )}
              </>
            ) : !orderComplete ? (
              <>
                <div className="sticky top-0 bg-white border-b border-dark-100/50 px-6 py-4 flex items-center justify-between z-10">
                  <h3 className="font-display text-lg font-bold text-dark-900">Checkout</h3>
                  {!isProcessing && (
                    <button onClick={() => setShowCheckout(false)} className="p-2 hover:bg-dark-100 rounded-xl">
                      <X className="w-5 h-5" />
                    </button>
                  )}
                </div>

                <div className="p-6 space-y-6 overflow-y-auto" style={{ maxHeight: 'calc(100vh - 120px)' }}>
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
                        <span className="text-brand-600">{formatCurrency(cartTotal)}</span>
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
                        <p className="font-semibold text-sm">M-Pesa</p>
                      </button>
                    </div>
                  </div>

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
                        You will receive an STK push on your phone.
                      </p>
                    </div>
                  )}

                  {paymentMethod === 'bank' && (
                    <div className="bg-brand-50 rounded-xl p-4 border border-brand-100">
                      <p className="font-semibold text-brand-800 mb-2">Bank Details</p>
                      <div className="space-y-1 text-sm text-brand-700">
                        <p>Bank: KCB</p>
                        <p>Account: Thee Legit Building Materials</p>
                        <p>Acc No: 1234567890</p>
                      </div>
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
                        Processing...
                      </span>
                    ) : (
                      <span>Complete Order</span>
                    )}
                  </button>
                </div>
              </>
            ) : (
              <div className="p-8 text-center">
                <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="w-10 h-10 text-emerald-600" />
                </div>
                <h3 className="font-display text-2xl font-bold text-dark-900 mb-2">Order Placed!</h3>
                <p className="text-dark-500 mb-6">Your order has been received and is being processed.</p>
                <button
                  onClick={() => { setShowCheckout(false); setOrderComplete(false); setIsCartOpen(false); }}
                  className="btn-primary"
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  )
}

export default CartDrawer
