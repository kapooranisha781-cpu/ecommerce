import React from 'react';

const Categories = () => {
  const categories = [
    { id: 1, name: 'All Products', icon: '🛍️' },
    { id: 2, name: 'Electronics', icon: '📱' },
    { id: 3, name: 'Clothing', icon: '👕' },
    { id: 4, name: 'Shoes', icon: '👟' },
    { id: 5, name: 'Accessories', icon: '🎒' },
    { id: 6, name: 'Home', icon: '🏠' }
  ];

  return (
    <section className="categories">
      <div className="container">
        <div className="categories-grid">
          {categories.map(category => (
            <div key={category.id} className="category-card">
              <span className="category-icon">{category.icon}</span>
              <span className="category-name">{category.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;