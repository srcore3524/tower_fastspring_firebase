'use client';
import { useRef, useEffect, useState } from 'react'
import Slider from 'react-slick'
import { useAuth } from '@/store/AuthContext.jsx'
import { useCart } from '@/store/CartContext.jsx'
import { useModal } from '@/store/ModalContext.jsx'
import { FaInfoCircle } from 'react-icons/fa'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import '@/styles/Carousel.css'

const Carousel = ({ items }) => {
  const sliderRef = useRef(null)
  const [featuredProducts, setFeaturedProducts] = useState([])
  const { isLoggedIn } = useAuth()
  const { addToCart } = useCart()
  const { openModal } = useModal()

  useEffect(() => {
    if (items && Array.isArray(items)) {
      const uniqueItems = [...new Map(items.map(item => [item.id, item])).values()];
      setFeaturedProducts(uniqueItems);
    }
  }, [items])

  const settings = {
    dots: true,
    infinite: featuredProducts.length > 1,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: featuredProducts.length > 1,
    autoplaySpeed: 5000,
    pauseOnHover: true,
    arrows: featuredProducts.length > 1,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          arrows: false
        }
      }
    ]
  }

  const handleInfoClick = (e, product) => {
    e.stopPropagation()
    openModal('description', product)
  }

  const handleBuyClick = (product) => {
    if (!isLoggedIn) {
      openModal('login')
      return
    }

    addToCart(product)
  }

  if (!featuredProducts || featuredProducts.length === 0) {
    return (
      <div className="carousel-container empty-carousel">
        <p>No featured products available</p>
      </div>
    )
  }

  return (
    <div className="carousel-container">
      <Slider ref={sliderRef} {...settings}>
        {featuredProducts.map((product, index) => (
          <div key={product.id || index} className="carousel-slide">
            <div className="slide-content">
              <div className="slide-text">
                <h3>{product.name}</h3>
                <p className="slide-description">{product.description}</p>
                <div className="slide-details">
                  {product.features && (
                    <ul className="features-list">
                      {product.features.map((feature, index) => (
                        <li key={index}>{feature}</li>
                      ))}
                    </ul>
                  )}
                </div>
                <div className="slide-actions">
                  <div className="price-tag">{product.price}</div>
                  <button
                    className="buy-now-button"
                    onClick={() => handleBuyClick(product)}
                  >
                    Buy Now
                  </button>
                  <button
                    className="info-button-carousel"
                    onClick={(e) => handleInfoClick(e, product)}
                    aria-label="View product details"
                  >
                    <FaInfoCircle />
                  </button>
                </div>
              </div>
              <div className="slide-image">
                <img src={product.image || 'https://via.placeholder.com/400'} alt={product.name} />
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  )
}

export default Carousel