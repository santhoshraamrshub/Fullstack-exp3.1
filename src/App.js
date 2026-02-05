import React from "react";
import ProductCard from "./ProductCard";

function App() {
  return (
    <div style={{ display: "flex", gap: "20px", padding: "20px" }}>
      <ProductCard
        name="Wireless Mouse"
        price={799}
        image="https://m.media-amazon.com/images/I/61qN9d08hgL._SX522_.jpg"
        quantity={10}
      />

      <ProductCard
        name="Mechanical Keyboard"
        price={2499}
        image="https://m.media-amazon.com/images/I/71VIc-MHaNL._SX522_.jpg"
        quantity={5}
      />

      <ProductCard
        name="Monitor"
        price={12799}
        image="https://m.media-amazon.com/images/I/81Zpm+JvTyL._SX679_.jpg"
        quantity={3}
      />
    </div>
  );
}

export default App;
