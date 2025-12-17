import React from 'react';
import './Sidebar.css';

const Sidebar = ({ onAddProduct }) => {
  return (
    <aside className="sidebar">
      <h3>Manage Products</h3>
      <button onClick={onAddProduct}>Add Product</button>
      {/* Add more options if needed */}
    </aside>
  );
};

export default Sidebar;