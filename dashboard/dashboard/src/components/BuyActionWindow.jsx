import React, { useState, useContext } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import GeneralContext from "./GeneralContext";
import "./BuyActionWindow.css";

const BuyActionWindow = ({ uid }) => {
  const { closeBuyWindow } = useContext(GeneralContext);

  const [stockQuantity, setStockQuantity] = useState("1");
  const [stockPrice, setStockPrice]       = useState("");

  const handleBuyClick = async () => {
    try {
      const token = localStorage.getItem("token");  // ← ADD

      const response = await axios.post(
        "http://localhost:3002/newOrder",
        {
          name:  uid,
          qty:   parseInt(stockQuantity) || 1,
          price: parseFloat(stockPrice) || 0,
          mode:  "BUY",
        },
        {
          headers: {
            authorization: token    // ← ADD
          }
        }
      );

      alert(response.data.message);
      closeBuyWindow();
    } catch (err) {
      console.log(err);
      alert("Failed to buy stock!");
    }
  };

  const handleCancelClick = () => {
    closeBuyWindow();
  };

  return (
    <div className="container" id="buy-window" draggable="true">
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
          <Link to="" className="btn btn-blue" onClick={handleBuyClick}>
            Buy
          </Link>
          <Link to="" className="btn btn-grey" onClick={handleCancelClick}>
            Cancel
          </Link>
        </div>
      </div>
    </div>
  );
};

export default BuyActionWindow;