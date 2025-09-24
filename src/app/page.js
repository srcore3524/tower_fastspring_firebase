'use client';

import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ProductGrid from '@/components/products/ProductGrid';
import Carousel from '@/components/common/Carousel';
import FAQ from '@/components/common/FAQ';
import Modal from '@/components/common/Modal';
import LoginModal from '@/components/auth/LoginModal';
import LoginSection from '@/components/auth/LoginSection';
import DescriptionModal from '@/components/common/DescriptionModal';
import CartModal from '@/components/cart';
import { useModal } from '@/store/ModalContext';
import { useProducts } from '@/store/ProductContext';
import { useAuth } from '@/store/AuthContext';
import '@/styles/App.css';
import { ProductCardSkeleton, ProductCarouselSkeleton } from '@/components/skeleton/productSkeleton';

export default function HomePage() {
  const { isModalOpen, modalType, modalData, closeModal } = useModal();
  const { isLoggedIn } = useAuth();
  const { products, loading } = useProducts();

  function renderModalContent() {
    if (modalType === 'login') {
      return <LoginModal onClose={closeModal} />;
    } else if (modalType === 'description') {
      return <DescriptionModal product={modalData} />;
    } else if (modalType === 'cart') {
      return <CartModal onClose={closeModal} />;
    }
    return null;
  }

  return (
    <div className="app">
      <Header />
      <div className="hero">
        <div className="hero-banner flex items-center gap-10">
          <img src="/images/logo.webp" alt="Game Shop Logo" className='w-36 rounded-2xl' />
          <div className="logo-title">
            <h1>The Tower - Idle Tower Defense</h1>
            <span className="subtitle">Tech Tree Games</span>
          </div>
        </div>
      </div>

      <main>
        {!isLoggedIn && <LoginSection />}
        <section id="featured" className="featured-section">
          <h2>Featured</h2>
          {loading ? (
            <ProductCarouselSkeleton />
          ) : (
            <Carousel items={products.featured} />
          )}
        </section>

        <section id="boosts" className="products-section">
          <h2>Boosts</h2>
          {loading ? (
            <ProductCardSkeleton count={4} />
          ) : (
            <ProductGrid data={products.boosts} />
          )}
        </section>

        <section id="gems" className="products-section">
          <h2>Gems</h2>
          {loading ? (
            <ProductCardSkeleton count={4} />
          ) : (
            <ProductGrid data={products.gems} />
          )}
        </section>

        <section id="stones" className="products-section">
          <h2>Stones</h2>
          {loading ? (
            <ProductCardSkeleton count={4} />
          ) : (
            <ProductGrid data={products.stones} />
          )}
        </section>
        
        <section id="pass" className="products-section">
          <h2>Pass</h2>
          {loading ? (
            <ProductCardSkeleton count={4} />
          ) : (
            <ProductGrid data={products.pass} />
          )}
        </section>

        <section id="faq" className="faq-section">
          <h2>FAQ</h2>
          <FAQ />
        </section>
      </main>

      <Footer />
      {isModalOpen && (
        <Modal onClose={closeModal}>
          {renderModalContent()}
        </Modal>
      )}
    </div>
  );
}