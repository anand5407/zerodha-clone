import React, { useEffect, useState } from "react";
import api from "../api";
import { useDashboardAuth } from "./DashboardAuthContext";

const Summary = () => {
  const { user } = useDashboardAuth();
  const [holdings, setHoldings] = useState([]);

  useEffect(() => {
    api.get("/allholdings").then(({ data }) => setHoldings(data));
  }, []);

  const totals = holdings.reduce(
    (result, holding) => {
      result.investment += holding.avg * holding.qty;
      result.currentValue += holding.price * holding.qty;
      return result;
    },
    { investment: 0, currentValue: 0 },
  );
  const profitLoss = totals.currentValue - totals.investment;

  return (
    <>
      <div className="username">
        <h6>Hi, {user.username}!</h6>
        <hr className="divider" />
      </div>

      <div className="section">
        <span>
          <p>Equity</p>
        </span>

        <div className="data">
          <div className="first">
            <h3>{holdings.length}</h3>
            <p>Instruments held</p>
          </div>
          <hr />

          <div className="second">
            <p>
              Current value <span>{totals.currentValue.toFixed(2)}</span>{" "}
            </p>
            <p>
              Investment <span>{totals.investment.toFixed(2)}</span>{" "}
            </p>
          </div>
        </div>
        <hr className="divider" />
      </div>

      <div className="section">
        <span>
          <p>Holdings ({holdings.length})</p>
        </span>

        <div className="data">
          <div className="first">
            <h3 className={profitLoss >= 0 ? "profit" : "loss"}>
              {profitLoss.toFixed(2)}
            </h3>
            <p>P&L</p>
          </div>
          <hr />

          <div className="second">
            <p>
              Current Value <span>{totals.currentValue.toFixed(2)}</span>{" "}
            </p>
            <p>
              Investment <span>{totals.investment.toFixed(2)}</span>{" "}
            </p>
          </div>
        </div>
        <hr className="divider" />
      </div>
    </>
  );
};

export default Summary;
