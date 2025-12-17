import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p>Email: info@fakestore.com</p>
          <p>Phone: +1 234 567 890</p>
        </div>
        <div className="footer-copyright">
          <p>&copy; 2025 Fake Store. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;