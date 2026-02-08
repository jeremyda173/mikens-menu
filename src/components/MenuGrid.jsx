import React from 'react';
import ProductCard from './ProductCard';

const MenuGrid = ({ products, onAddToCart }) => {
  return (
    <div className="container menu-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
      ))}
    </div>
  );
};

export default MenuGrid;
