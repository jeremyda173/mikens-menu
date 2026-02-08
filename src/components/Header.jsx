import React from 'react';

const Header = ({ cartCount, onOpenCart }) => {
  return (
    <header className="header">
      <div className="container header-content">
        <a href="/" className="logo">
          <span style={{ color: 'var(--color-primary)' }}>Miken's</span> Steakhouse
        </a>
        <button className="cart-btn" onClick={onOpenCart}>
          🛒
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </button>
      </div>
    </header>
  );
};

export default Header;
