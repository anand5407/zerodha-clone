import React from "react";
import { useNavigate } from "react-router-dom";
export default function Universe() {
  const navigate = useNavigate();
  function Login() {
    navigate("/signup");
  }
  return (
    <div className="container  mt-5 text-center">
      <div className="row text-center">
        <h2 className="mb-3">The Zerodha Universe</h2>
        <p className="mb-5">
          extend your treding and invistment experience further with our
          paterner plateform
        </p>
        <div className="col-4 p-3">
          <img src="/smallcaseLogo.png" alt="icon" />
          <p className="text-muted mb-5">Thematic investment plateform </p>
          <img
            src="/zerodhaFundhouse.png"
            alt="logo"
            style={{ height: "50px", width: "200px" }}
          />
          <p className="text-muted">Asset management</p>
        </div>
        <div className="col-4 p-3">
          <img src="/goldenpiLogo.png" alt="logo" />
          <p className="text-muted mb-5">bonds treding plateform</p>
          <img
            src="/66cf00a767ce283078f930c8image-7-1749222369845-compressed-1752471047955-compressed.png"
            alt="logo"
            style={{ height: "50px", width: "200px" }}
          />
          <p className="text-muted">Algo & Stratigy plateform</p>
        </div>
        <div className="col-4 p-3">
          <img src="/sensibullLogo.svg" alt="logo" />
          <p className="text-muted mb-5">options trding plateform</p>
          <img
            src="/dittoLogo.png"
            alt="logo"
            style={{ height: "50px", width: "200px" }}
          />
          <p className="text-muted">Algo & Stratigy plateform</p>
        </div>
      </div>
      <button
        className="p-3 btn btn-primary fs-5 mt-5 "
        style={{ width: "30%", margin: "0 auto" }}
        onClick={Login}
      >
        Sign Up
      </button>
    </div>
  );
}
