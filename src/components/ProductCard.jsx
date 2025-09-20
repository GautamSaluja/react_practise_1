import React from "react";

// Reusable ProductCard component
const ProductCard = ({ name, price, inStock }) => {
  return (
    <div style={styles.card}>
      <h2 style={styles.name}>{name}</h2>
      <p style={styles.price}>Price: ${price}</p>
      <p style={{ color: inStock ? "green" : "red" }}>
        {inStock ? "In Stock" : "Out of Stock"}
      </p>
    </div>
  );
};

// Inline styles
const styles = {
  card: {
    border: "1px solid #ccc",
    borderRadius: "8px",
    padding: "16px",
    margin: "10px",
    width: "200px",
    textAlign: "center",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
  },
  name: {
    fontSize: "18px",
    marginBottom: "8px",
  },
  price: {
    fontSize: "16px",
    marginBottom: "8px",
  },
};

export default ProductCard;
