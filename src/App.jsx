import React, { useState } from "react";
import ProductList from "./ProductList";
import Cart from "./Cart";

const App = () => {
  const [cartItems, setCartItems] = useState([]);

  const products = [
    { id: 1, name: "Laptop", price: 1200, description: "High performance laptop" },
    { id: 2, name: "Headphones", price: 200, description: "Noise cancelling" },
    { id: 3, name: "Mouse", price: 50, description: "Wireless mouse" }
  ];

  const addToCart = (product) => {
    setCartItems([...cartItems, product]); // ✅ Correct way to update state
  };

  return (
    <div>
      <h1>My Store</h1>
      <ProductList products={products} addToCart={addToCart} />
      <Cart cartItems={cartItems} />
    </div>
  );
};

export default App;
