import React, { useEffect, useState } from "react";
import axios from "axios";
import { jwtDecode } from "jwt-decode";

const Summary = () => {
  const [allholdings, setAllHoldings] = useState([]);
  const [username, setUsername] = useState("");

  useEffect(() => {
     const token = localStorage.getItem("token");

     try {
   
    if (token) {
      const decoded = jwtDecode(token);
      setUsername(decoded.username);
    }
  } catch (err) {
    console.log(err);
  }
  

    axios
      .get("http://localhost:3002/allHoldings", {
        headers: { authorization: token },
      })
      .then((res) => {
        setAllHoldings(res.data);
      })
      .catch((err) => {
        console.error(err);
      });
  }, []);

  // Calculations
  const totalInvestment = allholdings.reduce((sum, stock) => {
    return sum + stock.avg * stock.qty;
  }, 0);

  const currentValue = allholdings.reduce((sum, stock) => {
    return sum + stock.price * stock.qty;
  }, 0);

  const totalPnL = currentValue - totalInvestment;

  const totalPnLPercent =
    totalInvestment > 0
      ? ((totalPnL / totalInvestment) * 100).toFixed(2)
      : 0;

  const pnlClass = totalPnL >= 0 ? "profit" : "loss";

  return (
    <>
      <div className="username">
        <h6>Hi, {username || "User"}!</h6>
        <hr className="divider" />
      </div>

      <div className="section">
        <span>
          <p>Equity</p>
        </span>

        <div className="data">
          <div className="first">
            <h3>₹{currentValue.toFixed(2)}</h3>
            <p>Current Value</p>
          </div>

          <hr />

          <div className="second">
            <p>
              Holdings <span>{allholdings.length}</span>
            </p>

            <p>
              Investment <span>₹{totalInvestment.toFixed(2)}</span>
            </p>
          </div>
        </div>

        <hr className="divider" />
      </div>

      <div className="section">
        <span>
          <p>Holdings ({allholdings.length})</p>
        </span>

        <div className="data">
          <div className="first">
            <h3 className={pnlClass}>
              ₹{totalPnL.toFixed(2)}
              <small>
                {" "}
                {totalPnL >= 0 ? "+" : ""}
                {totalPnLPercent}%
              </small>
            </h3>

            <p>P&L</p>
          </div>

          <hr />

          <div className="second">
            <p>
              Current Value <span>₹{currentValue.toFixed(2)}</span>
            </p>

            <p>
              Investment <span>₹{totalInvestment.toFixed(2)}</span>
            </p>
          </div>
        </div>

        <hr className="divider" />
      </div>
    </>
  );
};

export default Summary;