import React from 'react';

const Header = () => {
  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <div className="logo">
            <h2>Shopify</h2>
          </div>
          <nav className="nav">
            <a href="#home" className="nav-link">Home</a>
            <a href="#products" className="nav-link">Products</a>
            <a href="#about" className="nav-link">About</a>
            <a href="#contact" className="nav-link">Contact</a>
          </nav>
          <div className="header-actions">
            <div className="search-box">
              <input type="text" placeholder="Search products..." />
            </div>
            <button className="cart-btn">🛒</button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;