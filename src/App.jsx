// App.js
import React from 'react';
import ProductCard from './components/ProductCard';
import './App.css'; // Optional: for styling

function App() {
  const products = [
    { name: "Wireless Mouse", price: 25.99, inStock: true },  // Available
    { name: "Keyboard", price: 45.5, inStock: false },        // Out of stock
    { name: "Monitor", price: 199.99, inStock: true },        // Available
  ];
  
  return (
    <div className="product-list-container">
      <h2>Products List</h2>
      <div className="product-list">
        {products.map((product, index) => (
          <ProductCard
            key={index}
            name={product.name}
            price={product.price}
            status={product.status}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
