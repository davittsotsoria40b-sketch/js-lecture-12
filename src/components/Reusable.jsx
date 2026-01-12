import React, { useState, useRef } from 'react';
import searchIcon from "../assets/search.svg";

const Reusable = () => {
  const products = [
    { id: 1, name: "High-End Laptop", price: 3200, category: "Electronics", inStock: true, rating: 4.8, description: "Powerful workstation for developers and creators." },
    { id: 2, name: "Ergonomic Mouse", price: 85, category: "Accessories", inStock: true, rating: 4.5, description: "Wireless vertical mouse designed to reduce wrist strain." },
    { id: 3, name: "Mechanical Keyboard", price: 150, category: "Accessories", inStock: false, rating: 4.9, description: "RGB backlit keyboard with tactile blue switches." },
    { id: 4, name: "Ultra-Wide Monitor", price: 600, category: "Electronics", inStock: true, rating: 4.7, description: "34-inch curved display for immersive multitasking." },
    { id: 5, name: "Noise-Cancelling Headphones", price: 250, category: "Audio", inStock: true, rating: 4.6, description: "Over-ear headphones with active noise cancellation." }
  ];

  const inputRef = useRef(null);
  
  const [filteredProducts, setFilteredProducts] = useState(products);

  const handleSearch = () => {
   
    const searchValue = inputRef.current.value.toLowerCase();
    
    const results = products.filter((product) =>
      product.name.toLowerCase().includes(searchValue)
    );
    setFilteredProducts(results);
  };

  return (
    <div style={{ padding: '20px' }}>
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        
        <input 
          ref={inputRef} 
          type="text" 
          placeholder="Search..." 
        />
        
        <button onClick={handleSearch}>
          <img src={searchIcon} alt="search" style={{ width: '20px' }} />
        </button>
      </div>

      <ul>
        {filteredProducts.map(product => (
          <li key={product.id}>{product.name} - ${product.price}</li>
        ))}
      </ul>
    </div>
  );
};

export default Reusable;