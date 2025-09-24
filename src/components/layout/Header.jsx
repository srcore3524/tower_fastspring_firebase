'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/store/AuthContext';
import { useCart } from '@/store/CartContext';
import { useModal } from '@/store/ModalContext';
import { FaShoppingCart, FaUser, FaSignOutAlt, FaSignInAlt } from 'react-icons/fa';
import Link from 'next/link';
import '@/styles/Header.css';

export default function Header() {
  const { isLoggedIn, user, logout } = useAuth();
  const { cartItems, totalItems } = useCart();
  const { openModal } = useModal();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  function handleCartClick() {
    openModal('cart');
  }

  return (
    <header className={`site-header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="header-container">
        <div>
          {
            (isLoggedIn && user) &&
            <div className="flex items-center gap-1 px-6 py-1 rounded-lg border border-purple-300">
              <div className="avatar"> <FaUser /></div>
              <span className="username">{user.name}</span>
            </div>
          }
        </div>

        <nav className={`main-nav ${isMobileMenuOpen ? 'open' : ''}`}>
          <ul>
            <li><a href="#featured" onClick={() => setIsMobileMenuOpen(false)}>Featured</a></li>
            <li><a href="#boosts" onClick={() => setIsMobileMenuOpen(false)}>Boosts</a></li>
            <li><a href="#gems" onClick={() => setIsMobileMenuOpen(false)}>Gems</a></li>
            <li><a href="#stones" onClick={() => setIsMobileMenuOpen(false)}>Stones</a></li>
            <li><a href="#pass" onClick={() => setIsMobileMenuOpen(false)}>Pass</a></li>
            <li><a href="#faq" onClick={() => setIsMobileMenuOpen(false)}>FAQ</a></li>
          </ul>
        </nav>

        <div className="header-actions">
          <button onClick={handleCartClick} className="relative">
            <div className="h-10 border border-purple-300 rounded-lg text-white flex items-center justify-center gap-3 p-3 transition-colors hover:bg-purple-700">
              <span>cart</span>
              <FaShoppingCart />
            </div>
            {isLoggedIn && totalItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {totalItems}
              </span>
            )}
          </button>
          <div className="ml-2">
            {
              (isLoggedIn && user) &&
              <button className="w-10 h-10 border border-purple-300 rounded-lg text-white flex items-center justify-center transition-colors hover:bg-purple-700"
                onClick={logout} aria-label="Log out">
                <FaSignOutAlt />
              </button>
            }
          </div>
        </div>
      </div>
    </header>
  );
}