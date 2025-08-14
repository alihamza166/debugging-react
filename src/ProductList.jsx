import React from "react";
import ProductItem from "./ProductItem";

const ProductList = ({ products, addToCart }) => {
  return (
    <div>
      {products.map((product) => (
        <ProductItem
          key={product.id}
          name={product.name}
          price={product.price} // ✅ Correct prop name
          description={product.description}
          addToCart={() => addToCart(product)}
        />
      ))}
    </div>
  );
};

export default ProductList;
