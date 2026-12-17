import React, { useState } from "react";
import "./BuyActionWindow.css";
import api from "../api";

const BuyActionWindow = ({ uid, onClose }) => {
  const [quantity, setQuantity] = useState(1);
  const [price, setPrice] = useState("");

  const handleCancelClick = () => {
    if (onClose) onClose();
  };

  const placeOrder = async () => {
    try {
      const response = await api.post("/placeorder", {
        name: uid,
        qty: quantity,
        price: price,
        mode: "buy",
      });
      console.log(response.data);
      alert("order places ");
      handleCancelClick();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="buy-action-window" id="buy-window" draggable="true">
      <div className="regular-order">
        <div className="inputs">
          <fieldset>
            <legend>Qty.</legend>
            <input
              type="number"
              name="qty"
              id="qty"
              min="1"
              onChange={(e) => setQuantity(Number(e.target.value) || 1)}
              value={quantity}
            />
          </fieldset>
          <fieldset>
            <legend>Price</legend>
            <input
              type="number"
              name="price"
              id="price"
              step="0.05"
              onChange={(e) => setPrice(e.target.value)}
              value={price}
            />
          </fieldset>
        </div>
      </div>

      <div className="buttons">
        <span>Margin required ₹140.65</span>
        <div>
          <button type="button" className="btn btn-blue" onClick={placeOrder}>
            Buy
          </button>
          <button
            type="button"
            className="btn btn-grey"
            onClick={handleCancelClick}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default BuyActionWindow;
