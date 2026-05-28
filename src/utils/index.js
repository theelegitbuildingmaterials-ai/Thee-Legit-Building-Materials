export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-KE', {
    style: 'currency',
    currency: 'KES',
    minimumFractionDigits: 0,
  }).format(amount)
}

export const formatPhone = (phone) => {
  const cleaned = phone.replace(/\D/g, '')
  if (cleaned.length === 10 && cleaned.startsWith('0')) {
    return `+254${cleaned.slice(1)}`
  }
  if (cleaned.length === 9) {
    return `+254${cleaned}`
  }
  if (cleaned.startsWith('254') && cleaned.length === 12) {
    return `+${cleaned}`
  }
  return phone
}

export const validateEmail = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export const validatePhone = (phone) => {
  const cleaned = phone.replace(/\D/g, '')
  return cleaned.length >= 9 && cleaned.length <= 12
}

export const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371
  const dLat = (lat2 - lat1) * Math.PI / 180
  const dLon = (lon2 - lon1) * Math.PI / 180
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLon/2) * Math.sin(dLon/2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a))
  return Math.round(R * c * 10) / 10
}

export const generateOrderId = () => {
  return `TLBM-${Date.now().toString(36).toUpperCase()}`
}

export const sendAdminNotification = async (type, data) => {
  const adminEmail = 'kimathitonny812@gmail.com'

  const notificationData = {
    to: adminEmail,
    type,
    timestamp: new Date().toISOString(),
    data,
  }

  console.log('📧 Admin Notification:', notificationData)

  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 500))

  // In production, replace with actual email service
  // Example: await fetch('/api/send-email', { method: 'POST', body: JSON.stringify(notificationData) })

  return { success: true, message: 'Notification queued for admin' }
}

export const simulateMPesaSTK = async (phone, amount) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        transactionId: `MPESA-${Date.now()}`,
        message: 'STK Push sent successfully',
        checkoutRequestId: `ws_CO_${Date.now()}`,
      })
    }, 2000)
  })
}

export const counties = [
  'Nairobi', 'Mombasa', 'Kisumu', 'Nakuru', 'Kiambu', 'Machakos', 'Kajiado',
  'Kilifi', 'Kwale', 'Taita Taveta', 'Lamu', 'Tana River', 'Garissa', 'Wajir',
  'Mandera', 'Marsabit', 'Isiolo', 'Meru', 'Tharaka Nithi', 'Embu', 'Kitui',
  'Makueni', 'Nyandarua', 'Nyeri', 'Kirinyaga', "Murang'a", 'Turkana',
  'West Pokot', 'Samburu', 'Trans Nzoia', 'Uasin Gishu', 'Elgeyo Marakwet',
  'Nandi', 'Baringo', 'Laikipia', 'Kakamega', 'Vihiga', 'Bungoma', 'Busia',
  'Siaya', 'Kisii', 'Nyamira', 'Migori', 'Homa Bay', 'Kericho', 'Bomet',
  'Narok'
]
