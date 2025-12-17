import React from 'react';
import ProductItem from './ProductItem';
import './ProductList.css';

const ProductList = ({ products, onEdit, onDelete, currentPage, totalPages, onPageChange }) => {
  const startIndex = (currentPage - 1) * 10;
  const endIndex = startIndex + 10;
  const currentProducts = products.slice(startIndex, endIndex);

  return (
    <div className="product-list">
      <h2>Products</h2>
      <div className="products">
        {currentProducts.map(product => (
          <ProductItem key={product.id} product={product} onEdit={onEdit} onDelete={onDelete} />
        ))}
      </div>
      <div className="pagination">
        <button onClick={() => onPageChange(currentPage - 1)} disabled={currentPage === 1}>Previous</button>
        <span>Page {currentPage} of {totalPages}</span>
        <button onClick={() => onPageChange(currentPage + 1)} disabled={currentPage === totalPages}>Next</button>
      </div>
    </div>
  );
};

export default ProductList;