import React from "react";
import { useNavigate } from "react-router-dom";
export default function Hero() {
  const navigate = useNavigate();
  function Login() {
    navigate("/signup");
  }
  return (
    <div className="container p-5 mb-5">
      <div className="row text-center">
        <img className="mb-5" src="/homeHero.png" alt="Home Hero" />
        <h1 className="mt-5">Invest In Everything</h1>
        <p>
          Online Plateform To Invest In Stoks,Derivatives,Mutial Funds And More
        </p>
        <button
          className="p-3 btn btn-primary fs-5"
          style={{ width: "30%", margin: "0 auto" }}
          onClick={Login}
        >
          Sign Up
        </button>
      </div>
    </div>
  );
}
