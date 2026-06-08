import React, { useEffect, useState } from "react";
import axios from "axios";

const Holdings = () => {
  const [allholdings, setallholdings] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("token");
    axios.get("http://localhost:3002/allHoldings", {
      headers: { authorization: token }
    }).then((res) => {
      setallholdings(res.data);
    });
  }, []);

  // ── Calculated values ──────────────────────
  const totalInvestment = allholdings.reduce((sum, stock) => {
    return sum + stock.avg * stock.qty;
  }, 0);

  const currentValue = allholdings.reduce((sum, stock) => {
    return sum + stock.price * stock.qty;
  }, 0);

  const totalPnL       = currentValue - totalInvestment;
  const totalPnLPercent = totalInvestment > 0 
    ? ((totalPnL / totalInvestment) * 100).toFixed(2) 
    : 0;
  const pnlClass = totalPnL >= 0 ? "profit" : "loss";
  // ───────────────────────────────────────────

  return (
    <>
      <h3 className="title">Holdings ({allholdings.length})</h3>

      <div className="order-table">
        <table>
          <thead>
            <tr>
              <th>Instrument</th>
              <th>Qty.</th>
              <th>Avg. cost</th>
              <th>LTP</th>
              <th>Cur. val</th>
              <th>P&L</th>
              <th>Net chg.</th>
              <th>Day chg.</th>
            </tr>
          </thead>

          <tbody>
            {allholdings.map((stock, index) => {
              const curValue = stock.price * stock.qty;
              const isProfit = curValue - stock.avg * stock.qty >= 0.0;
              const profClass = isProfit ? "profit" : "loss";
              const dayClass  = stock.isLoss ? "loss" : "profit";

              return (
                <tr key={index}>
                  <td>{stock.name}</td>
                  <td>{stock.qty}</td>
                  <td>{stock.avg.toFixed(2)}</td>
                  <td>{stock.price.toFixed(2)}</td>
                  <td>{curValue.toFixed(2)}</td>
                  <td className={profClass}>
                    {(curValue - stock.avg * stock.qty).toFixed(2)}
                  </td>
                  <td className={profClass}>{stock.net}</td>
                  <td className={dayClass}>{stock.day}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="row">
        <div className="col">
          <h5>₹{totalInvestment.toFixed(2)}</h5>      {/* ← calculated */}
          <p>Total investment</p>
        </div>
        <div className="col">
          <h5>₹{currentValue.toFixed(2)}</h5>         {/* ← calculated */}
          <p>Current value</p>
        </div>
        <div className="col">
          <h5 className={pnlClass}>
            {totalPnL >= 0 ? "+" : ""}
            {totalPnL.toFixed(2)} ({totalPnLPercent}%)  {/* ← calculated */}
          </h5>
          <p>P&L</p>
        </div>
      </div>
    </>
  );
};

export default Holdings;