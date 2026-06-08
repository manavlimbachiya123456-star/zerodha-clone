import React, { useEffect, useState } from "react";
import axios from "axios";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

const AnalyticsWindow = ({ uid, schemeCode, onClose }) => {
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading]     = useState(true);
  const [fundName, setFundName]   = useState("");

useEffect(() => {
  const basePrice = {
    INFY: 1555,
    ONGC: 117,
    TCS: 3195,
    KPITTECH: 266,
    QUICKHEAL: 309,
    WIPRO: 578,
    "M&M": 780,
    RELIANCE: 2112,
    HUL: 512,
  };

  const price = basePrice[uid] || 100;

  const sampleData = [
    { date: "Day 1", nav: price - 20 },
    { date: "Day 2", nav: price - 10 },
    { date: "Day 3", nav: price + 5 },
    { date: "Day 4", nav: price - 15 },
    { date: "Day 5", nav: price + 10 },
    { date: "Day 6", nav: price + 25 },
    { date: "Day 7", nav: price },
  ];

  setFundName(`${uid} Stock Analytics`);
  setChartData(sampleData);
  setLoading(false);
}, [uid]);

  return (
    <div style={{
      position:        "fixed",
      top:             "50%",
      left:            "50%",
      transform:       "translate(-50%, -50%)",
      zIndex:          100,
      backgroundColor: "#fff",
      borderRadius:    "8px",
      padding:         "24px",
      width:           "600px",
      boxShadow:       "0 8px 24px rgba(0,0,0,0.2)",
    }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "16px" }}>
        <div>
          <h3 style={{ margin: 0 }}>{uid}</h3>
          <p style={{ margin: 0, fontSize: "12px", color: "#888" }}>{fundName}</p>
        </div>
        <button
          onClick={onClose}
          style={{ background: "none", border: "none", fontSize: "20px", cursor: "pointer" }}
        >
          ✕
        </button>
      </div>

      {/* Chart */}
      {loading ? (
        <p style={{ textAlign: "center" }}>Loading chart...</p>
      ) : (
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis
              dataKey="date"
              tick={{ fontSize: 10 }}
              interval={4}
            />
            <YAxis
              domain={["auto", "auto"]}
              tick={{ fontSize: 10 }}
            />
            <Tooltip
              formatter={(value) => [`₹${value}`, "NAV"]}
            />
            <Line
              type="monotone"
              dataKey="nav"
              stroke="#387ed1"
              dot={false}
              strokeWidth={2}
            />
          </LineChart>
        </ResponsiveContainer>
      )}

      {/* Latest NAV info */}
      {chartData.length > 0 && (
        <div style={{ display: "flex", gap: "24px", marginTop: "16px" }}>
          <div>
            <p style={{ margin: 0, fontSize: "12px", color: "#888" }}>Latest NAV</p>
            <h4 style={{ margin: 0 }}>₹{chartData[chartData.length - 1].nav}</h4>
          </div>
          <div>
            <p style={{ margin: 0, fontSize: "12px", color: "#888" }}>30 Day Change</p>
            <h4 style={{
              margin: 0,
              color: chartData[chartData.length - 1].nav >= chartData[0].nav ? "green" : "red"
            }}>
              {((chartData[chartData.length - 1].nav - chartData[0].nav) / chartData[0].nav * 100).toFixed(2)}%
            </h4>
          </div>
        </div>
      )}
    </div>
  );
};

export default AnalyticsWindow;