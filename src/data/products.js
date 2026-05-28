export const productCategories = [
  {
    id: 'building-stones',
    name: 'Building Stones',
    icon: 'Mountain',
    description: 'Premium quality stones for all construction needs',
    subcategories: [
      { id: 'machine-cut', name: 'Machine Cut Stones', description: 'Precisely cut stones for modern construction' },
      { id: 'foundation', name: 'Foundation Stones', description: 'Heavy-duty stones for strong foundations' },
      { id: 'bush', name: 'Bush Stones', description: 'Natural bush-dressed stones for traditional builds' },
    ],
    image: 'https://images.unsplash.com/photo-1518005068251-37900150dfca?w=800&q=80',
    basePrice: 25,
    unit: 'piece',
    colors: ['Gray', 'Brown', 'Mixed'],
    qualities: ['Standard', 'Premium', 'Super Premium'],
    sizes: ['6x9 inches', '9x9 inches', 'Custom'],
  },
  {
    id: 'sand',
    name: 'Sand',
    icon: 'Waves',
    description: 'Fine and coarse sand for construction and plastering',
    image: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=800&q=80',
    basePrice: 1800,
    unit: 'tonne',
    altUnit: 'lorry',
    altUnitPrice: 25000,
    colors: ['Yellow', 'White', 'Black'],
    qualities: ['River Sand', 'Pit Sand', 'Sea Sand'],
    sizes: ['Fine', 'Medium', 'Coarse'],
  },
  {
    id: 'ballast',
    name: 'Ballast',
    icon: 'CircleDot',
    description: 'Hardcore ballast for concrete mixing and foundations',
    image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80',
    basePrice: 2200,
    unit: 'tonne',
    altUnit: 'lorry',
    altUnitPrice: 30000,
    colors: ['Gray', 'Mixed'],
    qualities: ['Grade 1', 'Grade 2', 'Grade 3'],
    sizes: ['1/2 inch', '3/4 inch', '1 inch'],
  },
  {
    id: 'cement',
    name: 'Cement',
    icon: 'Package',
    description: 'High-strength cement for durable construction',
    image: 'https://images.unsplash.com/photo-1565514020176-db9e6772fa1c?w=800&q=80',
    basePrice: 750,
    unit: 'bag',
    bulkUnit: 'pallet',
    bulkUnitPrice: 36000,
    bulkQuantity: 50,
    colors: ['Gray'],
    qualities: ['32.5R', '42.5R', '52.5R'],
    brands: ['Bamburi', 'Mombasa Cement', 'Savannah', 'East African Portland'],
  },
  {
    id: 'iron-sheets',
    name: 'Iron Sheets',
    icon: 'Layers',
    description: 'Corrugated and flat iron sheets for roofing',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80',
    basePrice: 850,
    unit: 'meter',
    colors: ['Silver', 'Blue', 'Green', 'Red', 'Brown', 'Black'],
    qualities: ['Gauge 30', 'Gauge 28', 'Gauge 26', 'Gauge 24'],
    types: ['Corrugated', 'Box Profile', 'Tile Profile', 'Flat Sheet'],
  },
  {
    id: 'metals',
    name: 'Metals',
    icon: 'Hexagon',
    description: 'Steel bars, rods, and metal fabrication materials',
    image: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=800&q=80',
    basePrice: 120,
    unit: 'kg',
    colors: ['Silver', 'Black', 'Galvanized'],
    qualities: ['Mild Steel', 'High Tensile', 'Stainless Steel'],
    types: ['Round Bars', 'Square Bars', 'Flat Bars', 'Angle Iron', 'Channel', 'Reinforcement Bars'],
  },
]

export const getProductById = (id) => {
  return productCategories.find(p => p.id === id)
}

export const getSubcategoryById = (productId, subId) => {
  const product = getProductById(productId)
  return product?.subcategories?.find(s => s.id === subId)
}

// Delivery location-based pricing multiplier
export const getLocationMultiplier = (county) => {
  const nearbyCounties = ['Nairobi', 'Kiambu', 'Machakos', 'Kajiado']
  const mediumDistance = ['Nakuru', 'Nyeri', "Murang'a", 'Kirinyaga', 'Embu', 'Meru']

  if (nearbyCounties.includes(county)) return 1.0
  if (mediumDistance.includes(county)) return 1.15
  return 1.35
}

// Distance-based delivery fee
export const calculateDeliveryFee = (distance) => {
  const baseFee = 500
  const perKmRate = 80
  return Math.round(baseFee + (distance * perKmRate))
}

// Dynamic price calculator
export const calculateProductPrice = (product, options) => {
  const { quantity, quality, color, type, size, location, unit } = options

  let basePrice = product.basePrice

  // Quality multiplier
  const qualityMultipliers = { 'Standard': 1, 'Premium': 1.2, 'Super Premium': 1.4, 'Grade 1': 1, 'Grade 2': 0.9, 'Grade 3': 0.8 }
  const qualityMult = qualityMultipliers[quality] || 1

  // Type/size adjustments
  const typeMultipliers = { 'Corrugated': 1, 'Box Profile': 1.1, 'Tile Profile': 1.2, 'Flat Sheet': 0.9 }
  const typeMult = typeMultipliers[type] || 1

  // Location multiplier
  const locationMult = getLocationMultiplier(location?.county) || 1

  // Unit adjustment
  let unitPrice = basePrice
  if (unit === 'lorry' && product.altUnitPrice) {
    unitPrice = product.altUnitPrice
  } else if (unit === 'pallet' && product.bulkUnitPrice) {
    unitPrice = product.bulkUnitPrice
  }

  const finalPrice = Math.round(unitPrice * qualityMult * typeMult * locationMult)
  const total = finalPrice * quantity

  return {
    unitPrice: finalPrice,
    total,
    breakdown: {
      basePrice: unitPrice,
      qualityMultiplier: qualityMult,
      typeMultiplier: typeMult,
      locationMultiplier: locationMult,
    }
  }
}
