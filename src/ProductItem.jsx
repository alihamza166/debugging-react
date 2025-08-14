import React from "react";

const ProductItem = React.memo(({ name, price, description, addToCart }) => { // ✅ Memoized to prevent re-renders
  return (
    <div style={{ border: "1px solid #ccc", margin: "10px", padding: "10px" }}>
      <h3>{name}</h3>
      <p>Price: {price}</p>
      <p>{description}</p>
      <button onClick={addToCart}>Add to Cart</button>
    </div>
  );
});

export default ProductItem;
