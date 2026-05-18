import React from 'react';
import Header from './Components/Header';
import Hero from './Components/Hero';
import Categories from './Components/Categories';
import ProductGrid from './Components/ProductGrid';
import Footer from './Components/Footer';
import './App.css';

const products = [
  {
    id: 1,
    name: "Wireless Headphones Pro",
    price: 299.99,
    originalPrice: 399.99,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
    rating: 4.8,
    reviews: 1247,
    category: "Electronics"
  },
  {
    id: 2,
    name: "Smart Watch Ultra",
    price: 199.99,
    originalPrice: 249.99,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
    rating: 4.6,
    reviews: 892,
    category: "Electronics"
  },
  {
    id: 3,
    name: "Premium Cotton T-Shirt",
    price: 29.99,
    originalPrice: 45.00,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop",
    rating: 4.9,
    reviews: 2345,
    category: "Clothing"
  },
  {
    id: 4,
    name: "Running Shoes Pro",
    price: 89.99,
    originalPrice: 129.99,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
    rating: 4.7,
    reviews: 1567,
    category: "Shoes"
  },
  {
    id: 5,
    name: "Laptop Backpack 15\"",
    price: 79.99,
    originalPrice: 99.99,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop",
    rating: 4.5,
    reviews: 678,
    category: "Accessories"
  },
  {
    id: 6,
    name: "Smart Coffee Maker",
    price: 149.99,
    originalPrice: 189.99,
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=400&fit=crop",
    rating: 4.8,
    reviews: 945,
    category: "Home"
  },
  {
    id: 7,
    name: "Wireless Mouse Pro",
    price: 39.99,
    originalPrice: 59.99,
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc70a79?w=400&h=400&fit=crop",
    rating: 4.4,
    reviews: 543,
    category: "Electronics"
  },
  {
    id: 8,
    name: "Leather Wallet",
    price: 49.99,
    originalPrice: 69.99,
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&h=400&fit=crop",
    rating: 4.9,
    reviews: 1234,
    category: "Accessories"
  }
];

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <Categories />
      <ProductGrid products={products} />
      <Footer />
    </div>
  );
}

export default App;
