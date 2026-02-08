import React from 'react';

const Cart = ({ isOpen, onClose, cartItems, onUpdateQuantity, onRemoveItem }) => {
  const total = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(price);
  };

  return (
    <>
      <div className={`cart-overlay ${isOpen ? 'open' : ''}`} onClick={onClose}></div>
      <div className={`cart-sidebar ${isOpen ? 'open' : ''}`}>
        <div className="cart-header">
          <h2>Tu Pedido</h2>
          <button className="close-cart" onClick={onClose}>&times;</button>
        </div>
        
        <div className="cart-items">
          {cartItems.length === 0 ? (
            <p style={{ textAlign: 'center', color: 'var(--color-text-muted)', marginTop: '2rem' }}>
              Tu carrito está vacío.
            </p>
          ) : (
            cartItems.map((item) => (
              <div key={item.id} className="cart-item">
                <img 
                  src={item.image && item.image.startsWith('http') ? item.image : `https://placehold.co/100x100/222/d4af37?text=${encodeURIComponent(item.name)}`} 
                  alt={item.name} 
                  className="cart-item-img"
                  onError={(e) => {
                    e.target.onerror = null; 
                    e.target.src = `https://placehold.co/100x100/222/d4af37?text=${encodeURIComponent(item.name)}`;
                  }}
                />
                <div className="cart-item-details">
                  <div className="cart-item-name">{item.name}</div>
                  <div className="cart-item-price">{formatPrice(item.price)}</div>
                  <div className="cart-controls">
                    <button 
                      className="qty-btn" 
                      onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                    >-</button>
                    <span>{item.quantity}</span>
                    <button 
                      className="qty-btn" 
                      onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                    >+</button>
                    <button 
                      style={{ marginLeft: 'auto', color: '#ff4444' }} 
                      onClick={() => onRemoveItem(item.id)}
                    >
                      <small>Eliminar</small>
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="cart-footer">
          <div className="total-row">
            <span>Total:</span>
            <span>{formatPrice(total)}</span>
          </div>
          <button className="btn-primary checkout-btn" disabled={cartItems.length === 0}>
            Confirmar Pedido
          </button>
        </div>
      </div>
    </>
  );
};

export default Cart;
