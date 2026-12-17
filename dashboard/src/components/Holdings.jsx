import React, { useEffect, useState } from "react";
import api from "../api";
import { VerticalGraph } from "./VerticalGraprh";

const Holdings = () => {
  const [holdings, setHolding] = useState([]);
  useEffect(() => {
    api.get("/allholdings").then(({ data }) => setHolding(data));
  }, []);

  const totals = holdings.reduce(
    (result, stock) => {
      result.investment += stock.avg * stock.qty;
      result.currentValue += stock.price * stock.qty;
      return result;
    },
    { investment: 0, currentValue: 0 },
  );
  const profitLoss = totals.currentValue - totals.investment;

  const labels = [
    "Instrument",
    "QTY",
    "AVG",
    "LTP",
    "Cur. val",
    "P&L",
    "Net chg.",
    "Day chg.",
  ];

  const data = {
    labels,
    datasets: [
      {
        label: "Stock Name",
        data: holdings.map((stock) => stock.price),
        backgroundColor: "rgba(255, 99, 132, 0.5)",
      },
    ],
  };

  return (
    <>
      <h3 className="title">Holdings ({holdings.length})</h3>

      <div className="order-table">
        <table>
          <tbody>
            <tr>
              <td>Instrument</td>
              <td>Qty.</td>
              <td>Avg. cost</td>
              <td>LTP</td>
              <td>Cur. val</td>
              <td>P&L</td>
              <td>Net chg.</td>
              <td>Day chg.</td>
            </tr>
          </tbody>

          {holdings.map((stock) => {
            const curvalue = stock.price * stock.qty;
            const isProfit = curvalue - stock.avg * stock.qty >= 0;
            const profitClass = isProfit ? "profit" : "loss";
            const dayClass = stock.day?.startsWith("-") ? "loss" : "profit";
            return (
              <tbody key={stock._id}>
                <tr>
                  <td>{stock.name}</td>
                  <td>{stock.qty}</td>
                  <td>{stock.avg.toFixed(2)}</td>
                  <td>{stock.price.toFixed(2)}</td>
                  <td>{curvalue.toFixed(2)}</td>
                  <td className={profitClass}>
                    {(curvalue - stock.avg * stock.qty).toFixed(2)}
                  </td>
                  <td className={profitClass}>{stock.net}</td>
                  <td className={dayClass}>{stock.day}</td>
                </tr>
              </tbody>
            );
          })}
        </table>
      </div>

      <div className="row">
        <div className="col">
          <h5>{totals.investment.toFixed(2)}</h5>
          <p>Total investment</p>
        </div>
        <div className="col">
          <h5>{totals.currentValue.toFixed(2)}</h5>
          <p>Current value</p>
        </div>
        <div className="col">
          <h5 className={profitLoss >= 0 ? "profit" : "loss"}>
            {profitLoss.toFixed(2)}
          </h5>
          <p>P&L</p>
        </div>
      </div>
      <VerticalGraph data={data} />
    </>
  );
};

export default Holdings;
