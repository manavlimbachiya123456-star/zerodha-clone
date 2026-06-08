import React, { useState, useContext } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import GeneralContext from "./GeneralContext";
import "./SellActionWindow.css";

const SellActionWindow = ({ uid }) => {
  const { closeSellWindow } = useContext(GeneralContext);

  const [stockQuantity, setStockQuantity] = useState("1");
  const [stockPrice, setStockPrice]       = useState("");

  const handleSellClick = async () => {
    try {
      const token = localStorage.getItem("token");  // ← ADD

      const response = await axios.post(
        "http://localhost:3002/newOrder",
        {
          name:  uid,
          qty:   parseInt(stockQuantity) || 1,
          price: parseFloat(stockPrice) || 0,
          mode:  "SELL",
        },
        {
          headers: {
            authorization: token    // ← ADD
          }
        }
      );

      alert(response.data.message);
      closeSellWindow();
    } catch (err) {
      console.log(err);
      alert("Failed to sell stock!");
    }
  };

  const handleCancelClick = () => {
    closeSellWindow();
  };

  return (
    <div className="container" id="sell-window" draggable="true">
      <div className="regular-order">
        <div className="inputs">
          <fieldset>
            <legend>Qty.</legend>
            <input
              type="number"
              name="qty"
              id="qty"
              value={stockQuantity}
              onChange={(e) => setStockQuantity(e.target.value)}
            />
          </fieldset>

          <fieldset>
            <legend>Price</legend>
            <input
              type="number"
              name="price"
              id="price"
              step="0.05"
              placeholder="0.00"
              value={stockPrice}
              onChange={(e) => setStockPrice(e.target.value)}
            />
          </fieldset>
        </div>
      </div>

      <div className="buttons">
        <span>
          Margin required ₹{((parseInt(stockQuantity) || 1) * (parseFloat(stockPrice) || 0)).toFixed(2)}
        </span>

        <div>
          <Link to="" className="btn btn-red" onClick={handleSellClick}>
            Sell
          </Link>
          <Link to="" className="btn btn-grey" onClick={handleCancelClick}>
            Cancel
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SellActionWindow;