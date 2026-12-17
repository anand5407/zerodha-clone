import React, { useContext, useState } from "react";
import { watchlist } from "../data/data";
import { Tooltip, Grow } from "@mui/material";
import { GeneralContext } from "./GeneralContext";
import { WatchListGraph } from "./WatchListGraph";
import {
  AddShoppingCart,
  BarChart,
  KeyboardArrowDown,
  KeyboardArrowUp,
  MoreHoriz,
  RemoveShoppingCart,
} from "@mui/icons-material";
const WatchList = () => {
  const graphColors = [
    "rgba(255, 99, 132, 0.7)",
    "rgba(54, 162, 235, 0.7)",
    "rgba(255, 206, 86, 0.7)",
    "rgba(75, 192, 192, 0.7)",
    "rgba(153, 102, 255, 0.7)",
    "rgba(255, 159, 64, 0.7)",
  ];
  const graphBorderColors = [
    "rgba(255, 99, 132, 1)",
    "rgba(54, 162, 235, 1)",
    "rgba(255, 206, 86, 1)",
    "rgba(75, 192, 192, 1)",
    "rgba(153, 102, 255, 1)",
    "rgba(255, 159, 64, 1)",
  ];
  const graphData = {
    labels: watchlist.map((stock) => stock.name),
    datasets: [
      {
        label: "Price",
        data: watchlist.map((stock) => stock.price),
        backgroundColor: watchlist.map(
          (_, index) => graphColors[index % graphColors.length],
        ),
        borderColor: watchlist.map(
          (_, index) => graphBorderColors[index % graphBorderColors.length],
        ),
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="watchlist-container">
      <div className="search-container">
        <input
          type="text"
          name="search"
          id="search"
          placeholder="Search eg:infy, bse, nifty fut weekly, gold mcx"
          className="search"
        />
        <span className="counts"> {watchlist.length}/ 50</span>
      </div>

      <ul className="list">
        {watchlist.map((stock, index) => {
          return <WatchlistItems stock={stock} key={index} />;
        })}
      </ul>
      <div className="watchlist-graph">
        <WatchListGraph data={graphData} />
      </div>
    </div>
  );
};

export default WatchList;

const WatchlistItems = ({ stock }) => {
  const [showWatchlistActions, setShowWatchlistActions] = useState(false);
  const handelMouseEnter = (e) => {
    setShowWatchlistActions(true);
  };
  const handelMouseExit = (e) => {
    setShowWatchlistActions(false);
  };
  return (
    <li onMouseEnter={handelMouseEnter} onMouseLeave={handelMouseExit}>
      <div className="item">
        <p className={stock.isDown ? "down" : "up"}>{stock.name}</p>
        <div className="itemInfo">
          <span className="percent">{stock.percent}</span>
          {stock.isDown ? (
            <KeyboardArrowDown className="down" />
          ) : (
            <KeyboardArrowUp className="down" />
          )}
        </div>
      </div>
      {showWatchlistActions && (
        <WatchlistActions
          uid={stock.name}
          onClose={() => setShowWatchlistActions(false)}
        />
      )}
    </li>
  );
};

const WatchlistActions = ({ uid }) => {
  const generalContext = useContext(GeneralContext);

  const handleBuyClick = () => {
    generalContext.openBuyWindow(uid);
  };
  const handlSellClick = () => {
    generalContext.openSellWindow(uid);
  };

  return (
    <span className="actions">
      <span>
        <Tooltip title="buy " placement="top" arrow TransitionComponent={Grow}>
          <button
            type="button"
            className="buy"
            aria-label="Buy"
            onClick={handleBuyClick}
          >
            <AddShoppingCart className="icon" />
          </button>
        </Tooltip>
      </span>
      <span>
        <Tooltip title="sell" placement="top" arrow TransitionComponent={Grow}>
          <button
            type="button"
            className="sell"
            aria-label="Sell"
            onClick={handlSellClick}
          >
            <RemoveShoppingCart className="icon" />
          </button>
        </Tooltip>
      </span>
      <span>
        <Tooltip
          title="Analytics"
          placement="top"
          arrow
          TransitionComponent={Grow}
        >
          <button type="button" className="action" aria-label="Analytics">
            <BarChart className="icon" />
          </button>
        </Tooltip>
      </span>
      <span>
        <Tooltip title="more" placement="top" arrow TransitionComponent={Grow}>
          <button type="button" className="action" aria-label="More actions">
            <MoreHoriz className="icon" />
          </button>
        </Tooltip>
      </span>
    </span>
  );
};
