// Email Service - Simulates sending emails to admin
// In production, integrate with EmailJS, SendGrid, or Firebase Functions

const ADMIN_EMAIL = 'kimathitonny812@gmail.com'

export const emailService = {
  // Send contact form submission
  sendContactForm: async (formData) => {
    const emailPayload = {
      to: ADMIN_EMAIL,
      from: formData.email,
      subject: `New Contact Form Submission from ${formData.fullName}`,
      body: `
        Name: ${formData.fullName}
        Phone: ${formData.phoneNumber}
        Email: ${formData.email}
        Message: ${formData.message}
        Timestamp: ${new Date().toISOString()}
      `,
      timestamp: new Date().toISOString(),
    }

    console.log('📧 Contact Form Email:', emailPayload)

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800))

    // Store in localStorage for demo
    const emails = JSON.parse(localStorage.getItem('tlbm_emails') || '[]')
    emails.push({ type: 'contact', ...emailPayload })
    localStorage.setItem('tlbm_emails', JSON.stringify(emails))

    return { success: true, message: 'Email sent to admin' }
  },

  // Send order notification
  sendOrderNotification: async (orderData) => {
    const emailPayload = {
      to: ADMIN_EMAIL,
      subject: `New Order: ${orderData.orderId}`,
      body: `
        Order ID: ${orderData.orderId}
        Customer: ${orderData.user?.fullNames || 'Guest'}
        Phone: ${orderData.user?.phoneNumber || 'N/A'}
        Total: KES ${orderData.total}
        Items: ${JSON.stringify(orderData.items, null, 2)}
        Payment Method: ${orderData.paymentMethod}
        Timestamp: ${orderData.timestamp}
      `,
      timestamp: new Date().toISOString(),
    }

    console.log('📧 Order Email:', emailPayload)

    await new Promise(resolve => setTimeout(resolve, 800))

    const emails = JSON.parse(localStorage.getItem('tlbm_emails') || '[]')
    emails.push({ type: 'order', ...emailPayload })
    localStorage.setItem('tlbm_emails', JSON.stringify(emails))

    return { success: true, message: 'Order notification sent' }
  },

  // Send cart/abandoned cart notification
  sendCartNotification: async (cartData) => {
    const emailPayload = {
      to: ADMIN_EMAIL,
      subject: `Cart Activity - ${cartData.type}`,
      body: `
        Type: ${cartData.type}
        User: ${cartData.user?.fullNames || 'Guest'}
        Items: ${JSON.stringify(cartData.items, null, 2)}
        Timestamp: ${new Date().toISOString()}
      `,
      timestamp: new Date().toISOString(),
    }

    console.log('📧 Cart Email:', emailPayload)

    await new Promise(resolve => setTimeout(resolve, 500))

    const emails = JSON.parse(localStorage.getItem('tlbm_emails') || '[]')
    emails.push({ type: 'cart', ...emailPayload })
    localStorage.setItem('tlbm_emails', JSON.stringify(emails))

    return { success: true, message: 'Cart notification sent' }
  },

  // Send inquiry notification
  sendInquiryNotification: async (inquiryData) => {
    const emailPayload = {
      to: ADMIN_EMAIL,
      subject: `New Product Inquiry`,
      body: `
        User: ${inquiryData.user?.fullNames || 'Guest'}
        Product: ${inquiryData.product}
        Details: ${JSON.stringify(inquiryData, null, 2)}
        Timestamp: ${new Date().toISOString()}
      `,
      timestamp: new Date().toISOString(),
    }

    console.log('📧 Inquiry Email:', emailPayload)

    await new Promise(resolve => setTimeout(resolve, 500))

    const emails = JSON.parse(localStorage.getItem('tlbm_emails') || '[]')
    emails.push({ type: 'inquiry', ...emailPayload })
    localStorage.setItem('tlbm_emails', JSON.stringify(emails))

    return { success: true, message: 'Inquiry notification sent' }
  },

  // Get all sent emails (for demo purposes)
  getSentEmails: () => {
    return JSON.parse(localStorage.getItem('tlbm_emails') || '[]')
  }
}
