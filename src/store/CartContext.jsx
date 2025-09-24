'use client';

import { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]); // This will store {path, quantity}
  const [fullCartItems, setFullCartItems] = useState([]); // This will store full product data for display

  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      try {
        const parsedCart = JSON.parse(savedCart);
        setCartItems(parsedCart);
      } catch (error) {
        console.error('Error loading cart from localStorage:', error);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product, quantity = 1) => {
    
    const productPath = product.productPath;
    
    setCartItems(prev => {
      const existingItem = prev.find(item => item.path === productPath);
      
      if (existingItem) {
        return prev.map(item =>
          item.path === productPath
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        return [...prev, { path: productPath, quantity }];
      }
    });

    setFullCartItems(prev => {
      const existingItem = prev.find(item => item.productPath === productPath);
      
      if (existingItem) {
        return prev.map(item =>
          item.productPath === productPath
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        return [...prev, { ...product, quantity }];
      }
    });
  };

  const removeFromCart = (productPath) => {
    setCartItems(prev => prev.filter(item => item.path !== productPath));
    setFullCartItems(prev => prev.filter(item => item.productPath !== productPath));
  };

  const updateQuantity = (productPath, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productPath);
      return;
    }

    setCartItems(prev =>
      prev.map(item =>
        item.path === productPath
          ? { ...item, quantity: newQuantity }
          : item
      )
    );

    setFullCartItems(prev =>
      prev.map(item =>
        item.productPath === productPath
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
    setFullCartItems([]);
  };

  const totalItems = fullCartItems.reduce((total, item) => total + item.quantity, 0);
  const totalPrice = fullCartItems.reduce((total, item) => {
    
    const cleanPrice = item.price.replace(/[£$€¥₹]/g, '');
    const price = parseFloat(cleanPrice);
    
    if (isNaN(price)) {
      console.error('Failed to parse price for item:', item.name, item.price);
      return total;
    }
    
    const itemTotal = price * item.quantity;
    
    return total + itemTotal;
  }, 0);

  // Get cart data in FastSpring format
  const getCartForFastSpring = () => {
    return cartItems;
  };

  const value = {
    cartItems: fullCartItems, 
    storageCartItems: cartItems, 
    totalItems,
    totalPrice,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartForFastSpring
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}