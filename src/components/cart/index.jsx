'use client';

import { useCart } from '@/store/CartContext';
import { useAuth } from '@/store/AuthContext';
import { buyFastSpringProduct } from '@/lib/fastspring';
import { FaMinus, FaPlus, FaTrash } from 'react-icons/fa';
import '@/styles/CartModal.css';

export default function CartModal({ onClose }) {
  const { isLoggedIn, user } = useAuth();
  const { 
    cartItems, // Full product data for display
    totalPrice, 
    updateQuantity, 
    removeFromCart, 
    clearCart,
    getCartForFastSpring // Get cart in FastSpring format
  } = useCart();

  const displayItems = isLoggedIn ? cartItems : [];
  const displayTotalPrice = isLoggedIn ? totalPrice : 0;

  function handleQuantityChange(productPath, newQuantity) {
    if (newQuantity <= 0) {
      removeFromCart(productPath);
    } else {
      updateQuantity(productPath, newQuantity);
    }
  }

  function handleCheckout() {
    if (!isLoggedIn || !user) {
      console.error('User not logged in');
      onClose();
      return;
    }

    if (displayItems.length === 0) {
      console.error('Cart is empty');
      return;
    }

    try {
      if (window.fastspring && window.fastspring.builder) {
        window.fastspring.builder.tag({ 'playerId': user.uid });
        
        const cartData = getCartForFastSpring();
        
        buyFastSpringProduct(cartData);
        clearCart();
        onClose();
      } else {
        console.error('FastSpring not loaded');
        alert('Payment system is not ready. Please try again in a moment.');
      }
    } catch (error) {
      console.error('Error during checkout:', error);
      alert('An error occurred during checkout. Please try again.');
    }
  }

  function handleKeepShopping() {
    onClose();
  }

  if (!isLoggedIn || displayItems.length === 0) {
    return (
      <div className="cart-modal">
        <div className="cart-header">
          <h2>Cart</h2>
        </div>
        
        <div className="empty-cart">
          <p>Your cart is empty. Keep shopping to find something you like!</p>
          <button 
            className="back-to-store-btn"
            onClick={handleKeepShopping}
          >
            Back to store
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-modal">
      <div className="cart-header">
        <h2>Cart</h2>
        <button 
          className="remove-all-btn"
          onClick={clearCart}
        >
          Remove all ✕
        </button>
      </div>

      <div className="cart-items">
        {displayItems.map((item) => (
          <div key={item.productPath} className="cart-item">
            <div className="item-image">
              <img 
                src={item.image || 'https://placehold.co/60'} 
                alt={item.name}
              />
            </div>
            
            <div className="item-details">
              <h3>{item.name}</h3>
              <div className="item-controls">
                <button
                  className="quantity-btn"
                  onClick={() => handleQuantityChange(item.productPath, item.quantity - 1)}
                  disabled={item.quantity <= 1}
                >
                  <FaMinus />
                </button>
                
                <span className="quantity">{item.quantity}</span>
                
                <button
                  className="quantity-btn"
                  onClick={() => handleQuantityChange(item.productPath, item.quantity + 1)}
                >
                  <FaPlus />
                </button>
                
                <button
                  className="remove-btn"
                  onClick={() => removeFromCart(item.productPath)}
                >
                  <FaTrash />
                </button>
              </div>
            </div>
            
            <div className="item-price">
              {item.price}
            </div>
          </div>
        ))}
      </div>

      <div className="cart-divider"></div>

      <div className="cart-total">
        <div className="total-row">
          <span className="total-label">Total</span>
          <span className="total-amount">£{displayTotalPrice.toFixed(2)}</span>
        </div>
        <p className="total-note">Additional taxes and fees may apply</p>
      </div>

      <div className="cart-actions">
        <button 
          className="keep-shopping-btn"
          onClick={handleKeepShopping}
        >
          Keep shopping
        </button>
        <button 
          className="checkout-btn"
          onClick={handleCheckout}
        >
          Check out
        </button>
      </div>
    </div>
  );
}