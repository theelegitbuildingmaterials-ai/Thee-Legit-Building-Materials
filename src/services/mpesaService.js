// M-Pesa STK Push Simulation Service
// In production, integrate with Safaricom Daraja API

export const mpesaService = {
  // Simulate STK Push
  initiateSTKPush: async (phoneNumber, amount, accountReference = 'TheeLegit') => {
    console.log('📱 M-Pesa STK Push Initiated:', { phoneNumber, amount, accountReference })

    // Validate phone
    const cleanedPhone = phoneNumber.replace(/\D/g, '')
    if (cleanedPhone.length < 9) {
      return { success: false, error: 'Invalid phone number' }
    }

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 2000))

    // Generate checkout request ID
    const checkoutRequestId = `ws_CO_${Date.now()}_${Math.random().toString(36).substr(2, 8).toUpperCase()}`

    // Store transaction in localStorage for demo
    const transactions = JSON.parse(localStorage.getItem('tlbm_mpesa') || '[]')
    transactions.push({
      checkoutRequestId,
      phoneNumber: cleanedPhone,
      amount,
      accountReference,
      status: 'pending',
      timestamp: new Date().toISOString(),
    })
    localStorage.setItem('tlbm_mpesa', JSON.stringify(transactions))

    return {
      success: true,
      checkoutRequestId,
      responseDescription: 'Success. Request accepted for processing',
      customerMessage: 'Enter your M-Pesa PIN to complete the transaction',
    }
  },

  // Simulate STK Push query/status check
  querySTKPush: async (checkoutRequestId) => {
    await new Promise(resolve => setTimeout(resolve, 1500))

    // Simulate random success (90% success rate for demo)
    const isSuccess = Math.random() > 0.1

    const transactions = JSON.parse(localStorage.getItem('tlbm_mpesa') || '[]')
    const transaction = transactions.find(t => t.checkoutRequestId === checkoutRequestId)

    if (transaction) {
      transaction.status = isSuccess ? 'completed' : 'failed'
      transaction.resultCode = isSuccess ? '0' : '1'
      transaction.resultDesc = isSuccess ? 'The service request is processed successfully.' : 'Transaction failed'
      localStorage.setItem('tlbm_mpesa', JSON.stringify(transactions))
    }

    return {
      success: isSuccess,
      resultCode: isSuccess ? '0' : '1',
      resultDesc: isSuccess ? 'The service request is processed successfully.' : 'Transaction failed',
      checkoutRequestId,
    }
  },

  // Simulate PIN entry modal
  showSTKPrompt: (phoneNumber, amount) => {
    return new Promise((resolve) => {
      console.log(`📱 STK Push sent to ${phoneNumber} for KES ${amount}`)

      setTimeout(() => {
        resolve({
          confirmed: true,
          message: 'PIN entered successfully',
        })
      }, 3000)
    })
  },

  // Get all transactions (for demo)
  getTransactions: () => {
    return JSON.parse(localStorage.getItem('tlbm_mpesa') || '[]')
  }
}
