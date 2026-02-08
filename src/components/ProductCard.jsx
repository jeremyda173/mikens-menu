import React from 'react';

const ProductCard = ({ product, onAddToCart }) => {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(price);
  };

  return (
    <div className="product-card fade-in">
      <div className="product-image-container">
        {/* Placeholder for now, later we can use generated images */}
        <div style={{
          width: '100%', 
          height: '100%', 
          backgroundColor: '#333', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          color: '#555'
        }}>
           {product.image ? (
            <img 
              src={product.image.startsWith('http') ? product.image : `https://placehold.co/400x300/222/d4af37?text=${encodeURIComponent(product.name)}`} 
              alt={product.name} 
              className="product-image"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = `https://placehold.co/400x300/222/d4af37?text=${encodeURIComponent(product.name)}`;
              }}
            />
           ) : (
             <span>No Image</span>
           )}
        </div>
      </div>
      <div className="product-info">
        <div className="product-header">
          <h3 className="product-name">{product.name}</h3>
          <span className="product-price">{formatPrice(product.price)}</span>
        </div>
        <p className="product-desc">{product.description}</p>
        <button className="add-btn" onClick={() => onAddToCart(product)}>
          <span>+</span> Agregar al Carrito
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
