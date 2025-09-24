'use client';
import { useState, useEffect } from 'react'
import ProductCard from './ProductCard.jsx'
import '@/styles/ProductGrid.css'

const ProductGrid = ({ data }) => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  
  useEffect(() => {
    setLoading(false);
    setProducts(data);
  }, [data])
  
  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading products...</p>
      </div>
    )
  }
  
  if (products.length === 0) {
    return <p className="no-products">No products available in this category.</p>
  }
  
  return (
    <div className="product-grid">
      {products.map(product => (
        <div className="product-item" key={product.id}>
          <ProductCard product={product} />
        </div>
      ))}
    </div>
  )
}

export default ProductGrid