'use client';

import '@/styles/DescriptionModal.css';

export default function DescriptionModal({ product }) {
  
  if (!product) {
    return (
      <div className="description-modal">
        <div className="description-header">
          <h2>Loading...</h2>
        </div>
      </div>
    );
  }
  
  
  
  return (
    <div className="description-modal">
      <div className="description-header">
        <h2>{product.name}</h2>
      </div>
      
      <div className="description-content">
        <div className="description-image">
          <img src={product.image || 'https://placehold.co/300'} alt={product.name} />
        </div>
        
        <div className="description-details">
          <p className="description-text">{product.description}</p>
          
          <div className="features-section">
            <h3>Details</h3>
            <ul className="features-list">
              
              {product.consumable !== undefined && (
                <li>{product.consumable ? 'One-time purchase' : 'Permanent unlock'}</li>
              )}
            </ul>
          </div>
          
          <div className="product-pricing">
            <div className="price-display">{product.price}</div>
          </div>
        </div>
      </div>
    </div>
  );
}