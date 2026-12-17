import React, { useEffect, useState } from "react";
import api from "../api";
import { PositionsChart } from "./PositionsChart";

const chartColors = [
  "rgb(245, 104, 52)",
  "rgb(53, 162, 235)",
  "rgb(76, 175, 80)",
  "rgb(155, 89, 182)",
  "rgb(241, 196, 15)",
  "rgb(52, 73, 94)",
];

const Positions = () => {
  const [positions, setPositions] = useState([]);
  useEffect(() => {
    api.get("/allpositions").then(({ data }) => setPositions(data));
  }, []);
  const data = {
    labels: ["Average price", "Current price"],
    datasets: positions.map((position, index) => {
      const color = chartColors[index % chartColors.length];

      return {
        label: position.name,
        data: [Number(position.avg), Number(position.price)],
        borderColor: color,
        backgroundColor: color,
        pointRadius: 4,
        tension: 0.25,
      };
    }),
  };

  return (
    <>
      <h3 className="title">Positions ({positions.length})</h3>

      <div className="order-table">
        <table>
          <thead>
            <tr>
              <th>Product</th>
              <th>Instrument</th>
              <th>Qty.</th>
              <th>Avg.</th>
              <th>LTP</th>
              <th>P&L</th>
              <th>Chg.</th>
            </tr>
          </thead>
          {positions.map((stock) => {
            const curvalue = stock.price * stock.qty;
            const isProfit = curvalue - stock.avg >= 0.0;
            const profitClass = isProfit ? "profit" : "loss";
            const dayClass = stock.isLoss ? "loss" : "profit";
            return (
              <tbody key={stock._id}>
                <tr>
                  <td>{stock.product}</td>
                  <td>{stock.name}</td>
                  <td>{stock.qty}</td>
                  <td>{stock.avg.toFixed(2)}</td>
                  <td>{stock.price.toFixed(2)}</td>
                  <td className={profitClass}>
                    {(curvalue - stock.avg * stock.qty).toFixed(2)}
                  </td>
                  <td className={dayClass}>{stock.day}</td>
                </tr>
              </tbody>
            );
          })}
        </table>
      </div>
      {positions.length > 0 && (
        <div className="positions-chart">
          <PositionsChart data={data} />
        </div>
      )}
    </>
  );
};

export default Positions;
