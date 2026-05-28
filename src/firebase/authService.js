import { 
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  onAuthStateChanged
} from 'firebase/auth'
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore'
import { auth, db } from './firebase'

export const firebaseAuthService = {
  // Register new user
  register: async (email, password, userData) => {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password)
      const user = userCredential.user

      // Update profile
      await updateProfile(user, {
        displayName: userData.fullName,
      })

      // Store user data in Firestore
      await setDoc(doc(db, 'users', user.uid), {
        uid: user.uid,
        fullName: userData.fullName,
        phoneNumber: userData.phoneNumber,
        address: userData.address,
        email: email,
        createdAt: serverTimestamp(),
        lastLogin: serverTimestamp(),
        role: 'customer',
      })

      return { success: true, user }
    } catch (error) {
      return { success: false, error: error.message }
    }
  },

  // Login user
  login: async (email, password) => {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password)
      const user = userCredential.user

      // Update last login
      await setDoc(doc(db, 'users', user.uid), {
        lastLogin: serverTimestamp(),
      }, { merge: true })

      // Get full user data
      const userDoc = await getDoc(doc(db, 'users', user.uid))
      const userData = userDoc.data()

      return { success: true, user: { ...user, ...userData } }
    } catch (error) {
      return { success: false, error: error.message }
    }
  },

  // Logout user
  logout: async () => {
    try {
      await signOut(auth)
      return { success: true }
    } catch (error) {
      return { success: false, error: error.message }
    }
  },

  // Auth state observer
  onAuthChange: (callback) => {
    return onAuthStateChanged(auth, callback)
  },

  // Get current user data
  getCurrentUserData: async (uid) => {
    try {
      const userDoc = await getDoc(doc(db, 'users', uid))
      if (userDoc.exists()) {
        return { success: true, data: userDoc.data() }
      }
      return { success: false, error: 'User not found' }
    } catch (error) {
      return { success: false, error: error.message }
    }
  }
}
