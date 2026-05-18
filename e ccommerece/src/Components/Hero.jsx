import React from 'react';

const Hero = () => {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1>Discover Amazing Products</h1>
            <p>Find the best deals on electronics, clothing, and more!</p>
            <button className="cta-button">Shop Now</button>
          </div>
          <div className="hero-image">
            <img 
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d4?w=600&h=450&fit=crop" 
              alt="Shopping" 
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;