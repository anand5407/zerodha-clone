import React, { useState } from "react";
import "./SetSellActionWindow.css";
import api from "../api";

const SellActionWindow = ({ uid, onClose }) => {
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
        mode: "sell",
      });

      console.log(response.data);
      handleCancelClick();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="sell-action-window" id="sell-window" draggable="true">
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
          <button type="button" className="btn btn-orange" onClick={placeOrder}>
            Sell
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

export default SellActionWindow;
