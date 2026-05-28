import React, { createContext, useContext, useState, useCallback } from 'react'

const CartContext = createContext(null)

export const useCart = () => {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used within CartProvider')
  return context
}

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    const stored = localStorage.getItem('tlbm_cart')
    return stored ? JSON.parse(stored) : []
  })
  const [isCartOpen, setIsCartOpen] = useState(false)

  const saveCart = useCallback((items) => {
    setCartItems(items)
    localStorage.setItem('tlbm_cart', JSON.stringify(items))
  }, [])

  const addToCart = (product, quantity = 1, options = {}) => {
    const existingIndex = cartItems.findIndex(
      item => item.id === product.id && 
              JSON.stringify(item.options) === JSON.stringify(options)
    )

    if (existingIndex >= 0) {
      const updated = [...cartItems]
      updated[existingIndex].quantity += quantity
      saveCart(updated)
    } else {
      saveCart([...cartItems, { ...product, quantity, options, cartId: Date.now() }])
    }
  }

  const removeFromCart = (cartId) => {
    saveCart(cartItems.filter(item => item.cartId !== cartId))
  }

  const updateQuantity = (cartId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(cartId)
      return
    }
    saveCart(cartItems.map(item => 
      item.cartId === cartId ? { ...item, quantity } : item
    ))
  }

  const clearCart = () => {
    saveCart([])
  }

  const cartTotal = cartItems.reduce((sum, item) => {
    const price = item.options?.finalPrice || item.price || 0
    return sum + (price * item.quantity)
  }, 0)

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <CartContext.Provider value={{
      cartItems,
      cartTotal,
      cartCount,
      isCartOpen,
      setIsCartOpen,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
    }}>
      {children}
    </CartContext.Provider>
  )
}
