import React, { useState } from "react";
import "./ProductCard.css";

function ProductCard(props) {
  const [quantity, setQuantity] = useState(props.quantity);
  const [buyCount, setBuyCount] = useState(1);

  const handleAddToCart = () => {
    if (buyCount <= 0) return;

    if (buyCount > quantity) {
      alert("Not enough stock!");
      return;
    }

    setQuantity(quantity - buyCount);
    setBuyCount(1); // reset input
  };

  return (
    <div className="card">
      <img src={props.image} alt={props.name} className="product-img" />

      <h2>{props.name}</h2>
      <p className="price">₹{props.price}</p>

      <p className="available">Available: {quantity}</p>

      <input
        type="number"
        min="1"
        value={buyCount}
        onChange={(e) => setBuyCount(Number(e.target.value))}
        className="qty-input"
      />

      <button onClick={handleAddToCart} disabled={quantity === 0}>
        Add to Cart
      </button>

      {quantity > 0 ? (
        <span className="stock in">In Stock</span>
      ) : (
        <span className="stock out">Out of Stock</span>
      )}
    </div>
  );
}

export default ProductCard;
