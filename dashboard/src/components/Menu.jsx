import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useDashboardAuth } from "./DashboardAuthContext";

const Menu = () => {
  const { user, logout } = useDashboardAuth();
  let [selectedMenue, setSelectedMenue] = useState(0);
  let [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const hendalMenueClick = (index) => {
    setSelectedMenue(index);
  };
  const heandelProfileClick = () => {
    setIsProfileDropdownOpen(!isProfileDropdownOpen);
  };
  let menueClass = "menu";
  let activeMenuelass = "menu selected";
  return (
    <div className="menu-container">
      <img src="logo.png" style={{ width: "50px" }} />
      <div className="menus">
        <ul>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/"
              onClick={() => {
                hendalMenueClick(0);
              }}
            >
              <p className={selectedMenue === 0 ? activeMenuelass : menueClass}>
                Dashboard
              </p>
            </Link>
          </li>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/orders"
              onClick={() => {
                hendalMenueClick(1);
              }}
            >
              {" "}
              <p className={selectedMenue === 1 ? activeMenuelass : menueClass}>
                Orders
              </p>
            </Link>
          </li>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/holdings"
              onClick={() => {
                hendalMenueClick(2);
              }}
            >
              {" "}
              <p className={selectedMenue === 2 ? activeMenuelass : menueClass}>
                Holdings
              </p>
            </Link>
          </li>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/positions"
              onClick={() => {
                hendalMenueClick(3);
              }}
            >
              <p className={selectedMenue === 3 ? activeMenuelass : menueClass}>
                Positions
              </p>
            </Link>
          </li>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/funds"
              onClick={() => {
                hendalMenueClick(4);
              }}
            >
              {" "}
              <p className={selectedMenue === 4 ? activeMenuelass : menueClass}>
                Funds
              </p>
            </Link>
          </li>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/app"
              onClick={() => {
                hendalMenueClick(5);
              }}
            >
              {" "}
              <p className={selectedMenue === 5 ? activeMenuelass : menueClass}>
                Apps
              </p>
            </Link>
          </li>
        </ul>
        <hr />
        <div
          className="profile"
          onClick={() => {
            heandelProfileClick();
          }}
        >
          <div className="avatar">
            {user.username.slice(0, 2).toUpperCase()}
          </div>
          <p className="username">{user.username}</p>
          <button
            className="logout-button"
            type="button"
            onClick={logout}
            aria-label="Log out"
          >
            Log out
          </button>
        </div>
      </div>
    </div>
  );
};

export default Menu;
