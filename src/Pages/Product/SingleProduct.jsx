// SingleProduct.jsx
import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./SingleProduct.css";

function SingleProduct({ products }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [packets, setPackets] = useState(0);
  const [boxes, setBoxes] = useState(0);
  const [customAmount, setCustomAmount] = useState("");
  const [useCustomAmount, setUseCustomAmount] = useState(false);

  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return (
      <div className="single-product">
        <br />
        <h2>Product Not Found</h2>
        <button onClick={() => navigate("/products")}>Back to Products</button>
      </div>
    );
  }

  const packetCount = !isNaN(product.Packet) && product.Packet !== "N/A" ? parseInt(product.Packet) : 0;
  const boxPcs = !isNaN(product.pscPerBox) && product.pscPerBox !== "N/A" ? parseInt(product.pscPerBox) : 0;
  const packetRate = 
      (typeof product.rateOfPackets === "string" && product.rateOfPackets.startsWith("₹")) 
        ? parseFloat(product.rateOfPackets.replace(/[₹\s]/g, "")) 
        : 0;
  // Fallback per piece rate
  const perPieceRate = !isNaN(product.rate) && product.rate !== "N/A"
    ? parseFloat(product.rate)
    : (packetCount > 0 && packetRate > 0 ? packetRate / packetCount : 0);

  // Total pieces calculation
  const getTotalPieces = () => {
    return packets * packetCount + boxes * boxPcs;
  };

  // Price calculation
  const calculateTotalPrice = () => {
    if (useCustomAmount && customAmount && !isNaN(customAmount)) {
      return (getTotalPieces() * parseFloat(customAmount)).toFixed(2);
    }
    // Per-packet price
    let total = 0;
    if (packetCount > 0 && packetRate > 0) {
      total += packets * packetRate;
    }
    // Boxes
    if (boxPcs > 0 && perPieceRate > 0) {
      total += boxes * boxPcs * perPieceRate;
    }
    return total.toFixed(2);
  };

  const handlePacketsChange = (e) => {
    const value = Math.max(0, parseInt(e.target.value) || 0);
    setPackets(value);
  };
  const handleBoxesChange = (e) => {
    const value = Math.max(0, parseInt(e.target.value) || 0);
    setBoxes(value);
  };

  const incrementPackets = () => setPackets((p) => p + 1);
  const decrementPackets = () => setPackets((p) => Math.max(0, p - 1));

  const incrementBoxes = () => setBoxes((b) => b + 1);
  const decrementBoxes = () => setBoxes((b) => Math.max(0, b - 1));

  return (
    <div className="single-product">
      <br />
      <br />
      <button className="back-button" onClick={() => navigate(-1)}>
        ← Back
      </button>
      <h2>{product.name}</h2>
      <p>Category: {product.category}</p>
      <div className="image-container">
        {product.image ? (
          <img src={product.image} alt={product.name} />
        ) : (
          <div className="placeholder-img">📦</div>
        )}
      </div>
      <div className="product-details">
        {packetRate > 0 && (
          <p>
            <strong>Price per Packet:</strong> ₹{packetRate} ({packetCount} pcs/packet)
          </p>
        )}
        {boxPcs > 0 && (
          <p>
            <strong>Pcs per Box:</strong> {boxPcs}
          </p>
        )}
        {perPieceRate > 0 && (
          <p>
            <strong>Price per Piece:</strong> ₹{perPieceRate.toFixed(4)}
          </p>
        )}
      </div>
      <div className="quantity-selectors">
        {packetCount > 0 && (
          <div className="quantity-selector">
            <label htmlFor="packets">Packets:</label>
            <div className="quantity-controls">
              <button type="button" onClick={decrementPackets}>-</button>
              <input
                type="number"
                id="packets"
                min="0"
                value={packets}
                onChange={handlePacketsChange}
              />
              <button type="button" onClick={incrementPackets}>+</button>
            </div>
          </div>
        )}
        {boxPcs > 0 && (
          <div className="quantity-selector">
            <label htmlFor="boxes">Boxes:</label>
            <div className="quantity-controls">
              <button type="button" onClick={decrementBoxes}>-</button>
              <input
                type="number"
                id="boxes"
                min="0"
                value={boxes}
                onChange={handleBoxesChange}
              />
              <button type="button" onClick={incrementBoxes}>+</button>
            </div>
          </div>
        )}
        <div className="custom-amount-selector">
          <label>
            <input
              type="checkbox"
              checked={useCustomAmount}
              onChange={() => setUseCustomAmount(!useCustomAmount)}
            />
            Use custom amount per piece
          </label>
          {useCustomAmount && (
            <div className="custom-amount-input">
              <label htmlFor="customAmount">Amount per piece (₹):</label>
              <input
                type="number"
                id="customAmount"
                min="0"
                step="0.01"
                value={customAmount}
                onChange={(e) => setCustomAmount(e.target.value)}
                placeholder="Enter amount"
              />
            </div>
          )}
        </div>
      </div>
      <div className="total-price">
        <h3>Total Pieces: {getTotalPieces()}</h3>
        <h3>Total: ₹{calculateTotalPrice()}</h3>
      </div>
      <button
        className="quote-btn"
        onClick={() => {
          let message = `Hello, I am interested in "${product.name}" from category "${product.category}".`;
          if (packets > 0) message += ` Packets: ${packets}.`;
          if (boxes > 0) message += ` Boxes: ${boxes}.`;
          if (useCustomAmount && customAmount) {
            message += ` Custom amount per piece: ₹${customAmount}.`;
          }
          message += ` Total pieces: ${getTotalPieces()}.`;
          message += ` Total amount: ₹${calculateTotalPrice()}.`;
          message += ` Please provide me the quote.`;
          const url = `https://wa.me/918980005230?text=${encodeURIComponent(message)}`;
          window.open(url, "_blank");
        }}
        disabled={packets === 0 && boxes === 0}
      >
        Get Quote
      </button>
    </div>
  );
}

export default SingleProduct;
