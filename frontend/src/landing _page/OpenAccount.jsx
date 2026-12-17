import React from "react";
import { useNavigate } from "react-router-dom";
export default function OpenAccount() {
  const navigate = useNavigate();
  function Login() {
    navigate("/signup");
  }
  return (
    <div className="container p-5 mb-5">
      <div className="row text-center">
        <h1 className="mt-5">Open your account now</h1>
        <p className="mt-3">
          Morden plateform and apps, 0 for investment and flate 20 intraday and
          F&O trades
        </p>
        <button
          className="p-3 btn btn-primary fs-5 mt-3"
          style={{ width: "30%", margin: "0 auto" }}
          onClick={Login}
        >
          Sign Up now
        </button>
      </div>
    </div>
  );
}
