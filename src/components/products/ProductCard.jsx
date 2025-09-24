'use client';

import { useState } from 'react';
import { useAuth } from '@/store/AuthContext';
import { useCart } from '@/store/CartContext';
import { useModal } from '@/store/ModalContext';
import { FaInfoCircle, FaShoppingCart, FaCreditCard, FaMinus, FaPlus } from 'react-icons/fa';
import '@/styles/ProductCard.css';
import { buyFastSpringProduct } from '@/lib/fastspring';

export default function ProductCard({ product }) {
  const { isLoggedIn } = useAuth();
  const { addToCart } = useCart();
  const { openModal } = useModal();
  const [isHovered, setIsHovered] = useState(false);
  const [showQuantity, setShowQuantity] = useState(false);
  const [quantity, setQuantity] = useState(1);

  function handleInfoClick(e) {
    e.stopPropagation();
    openModal('description', product);
  }

  function oneItemPurchaseClick(e,product) {
    e.stopPropagation();
    if (!isLoggedIn) {
      openModal('login');
      return;
    }
    const fsProduct = [
      {
        'path': product.productPath,
        'quantity': 1
      }
    ]
    buyFastSpringProduct(fsProduct)
  }

  function handleCartClick(e) {
    e.stopPropagation();

    if (!isLoggedIn) {
      openModal('login');
      return;
    }

    setShowQuantity(!showQuantity);
  }

  function handleAddToCart(e) {
    e.stopPropagation();
    addToCart(product, quantity);
    setQuantity(1);
    setShowQuantity(false);
  }

  function handleCardClick() {
    openModal('description', product);
  }

  function increaseQuantity(e) {
    e.stopPropagation();
    setQuantity(prev => prev + 1);
  }

  function decreaseQuantity(e) {
    e.stopPropagation();
    if (quantity > 1) {
      setQuantity(prev => prev - 1);
    }
  }

  return (
    <div
      className={`product-card ${isHovered ? 'hovered' : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleCardClick}
      role="button"
      tabIndex={0}
    >

      <div className="card-image">
        <img src={product.image || 'https://placehold.co/300'} alt={product.name} />
      </div>

      <div className="card-content">
        <div className="card-header">
          <h3>{product.name}</h3>
          <button
            className="info-button"
            onClick={handleInfoClick}
            aria-label="View product details"
          >
            <FaInfoCircle />
          </button>
        </div>
        <p className="description">{product.description}</p>
        <div className="product-details gap-2">
          {showQuantity ? (
            <div
              className="w-full bg-white rounded-md flex items-center space-x-2"
              onClick={e => e.stopPropagation()}
            >
              <button
                className={`w-7 h-7 rounded-full flex items-center justify-center ${quantity <= 1 ? 'bg-gray-300 cursor-not-allowed' : 'bg-gray-200 hover:bg-gray-300'}`}
                onClick={decreaseQuantity}
                disabled={quantity <= 1}
                aria-label="Decrease quantity"
              >
                <FaMinus className="text-sm text-gray-700" />
              </button>
              <span className="font-bold flex-1/4 text-center text-black">{quantity}</span>
              <button
                className="w-7 h-7 rounded-full bg-gray-200 flex items-center justify-center hover:bg-gray-300"
                onClick={increaseQuantity}
                aria-label="Increase quantity"
              >
                <FaPlus className="text-sm text-gray-700" />
              </button>
              <button
                className="w-7 h-7 bg-pink-500 text-white py-1 px-3 hover:bg-pink-600 transition-colors text-sm"
                onClick={handleAddToCart}
                aria-label="Confirm add to cart"
              >
                ✔
              </button>
            </div>
          ) : (
            <button className="flex gap-2 w-full h-8 rounded-full bg-purple-100 text-black items-center justify-center hover:scale-90 transition-transform duration-500"
              onClick={(e) => oneItemPurchaseClick(e, product)} aria-label="Buy now">
              <span>{product.price}</span>
            </button>
          )
          }

          <button className="w-14 h-8 rounded-full bg-purple-100 text-black flex items-center justify-center hover:scale-90 transition-transform duration-500"
            onClick={handleCartClick} aria-label="Add to cart">
            <FaShoppingCart />
          </button>
        </div>


      </div>
    </div>
  );
}