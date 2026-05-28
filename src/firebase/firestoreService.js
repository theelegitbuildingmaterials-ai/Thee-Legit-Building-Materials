import { 
  collection, 
  doc, 
  setDoc, 
  getDoc, 
  getDocs, 
  query, 
  where, 
  orderBy, 
  serverTimestamp,
  updateDoc,
  deleteDoc
} from 'firebase/firestore'
import { db } from './firebase'

// Orders Collection
export const orderService = {
  createOrder: async (orderData) => {
    try {
      const orderRef = doc(collection(db, 'orders'))
      await setDoc(orderRef, {
        ...orderData,
        createdAt: serverTimestamp(),
        status: 'pending',
      })
      return { success: true, orderId: orderRef.id }
    } catch (error) {
      return { success: false, error: error.message }
    }
  },

  getUserOrders: async (userId) => {
    try {
      const q = query(
        collection(db, 'orders'),
        where('userId', '==', userId),
        orderBy('createdAt', 'desc')
      )
      const snapshot = await getDocs(q)
      return { success: true, orders: snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) }
    } catch (error) {
      return { success: false, error: error.message }
    }
  },

  getOrderById: async (orderId) => {
    try {
      const orderDoc = await getDoc(doc(db, 'orders', orderId))
      if (orderDoc.exists()) {
        return { success: true, order: { id: orderDoc.id, ...orderDoc.data() } }
      }
      return { success: false, error: 'Order not found' }
    } catch (error) {
      return { success: false, error: error.message }
    }
  },

  updateOrderStatus: async (orderId, status) => {
    try {
      await updateDoc(doc(db, 'orders', orderId), {
        status,
        updatedAt: serverTimestamp(),
      })
      return { success: true }
    } catch (error) {
      return { success: false, error: error.message }
    }
  }
}

// Inquiries Collection
export const inquiryService = {
  createInquiry: async (inquiryData) => {
    try {
      const inquiryRef = doc(collection(db, 'inquiries'))
      await setDoc(inquiryRef, {
        ...inquiryData,
        createdAt: serverTimestamp(),
        status: 'new',
      })
      return { success: true, inquiryId: inquiryRef.id }
    } catch (error) {
      return { success: false, error: error.message }
    }
  },

  getAllInquiries: async () => {
    try {
      const q = query(collection(db, 'inquiries'), orderBy('createdAt', 'desc'))
      const snapshot = await getDocs(q)
      return { success: true, inquiries: snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) }
    } catch (error) {
      return { success: false, error: error.message }
    }
  }
}

// Cart Collection (server-side backup)
export const cartService = {
  saveCart: async (userId, cartItems) => {
    try {
      await setDoc(doc(db, 'carts', userId), {
        userId,
        items: cartItems,
        updatedAt: serverTimestamp(),
      })
      return { success: true }
    } catch (error) {
      return { success: false, error: error.message }
    }
  },

  getCart: async (userId) => {
    try {
      const cartDoc = await getDoc(doc(db, 'carts', userId))
      if (cartDoc.exists()) {
        return { success: true, cart: cartDoc.data() }
      }
      return { success: true, cart: { items: [] } }
    } catch (error) {
      return { success: false, error: error.message }
    }
  }
}

// Checkout Attempts Collection
export const checkoutService = {
  logCheckoutAttempt: async (data) => {
    try {
      const attemptRef = doc(collection(db, 'checkout_attempts'))
      await setDoc(attemptRef, {
        ...data,
        createdAt: serverTimestamp(),
      })
      return { success: true }
    } catch (error) {
      return { success: false, error: error.message }
    }
  }
}
