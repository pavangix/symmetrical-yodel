import React from 'react';
import './ProductItem.css';

const ProductItem = ({ product, onEdit, onDelete }) => {
  return (
    <div className="product-item">
      <img src={product.image} alt={product.title} />
      <h3>{product.title}</h3>
      <p>${product.price}</p>
      <div className="actions">
        <button onClick={() => onEdit(product)}>Edit</button>
        <button onClick={() => onDelete(product.id)}>Delete</button>
      </div>
    </div>
  );
};

export default ProductItem;