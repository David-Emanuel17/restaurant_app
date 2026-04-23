import React from "react";

function ProductCard({ product }) {
  return (
    <div style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}>
      <h3>{product.title}</h3>
      <img src={product.image} alt="" width="100" />
      <p>{product.price} $</p>
    </div>
  );
}

export default ProductCard;