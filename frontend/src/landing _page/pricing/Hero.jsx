import React from "react";

export default function Hero() {
  return (
    <div className="container">
      <div className="row">
        <div className="col-4 text-center px-4">
          <img src="/pricing0.svg" alt="" className="mb-3" />

          <h2 className="mb-3">free equity delivery</h2>

          <p className="text-muted">
            Free equity delivery on all stocks, with zero brokerage charges.
          </p>
        </div>

        <div className="col-4 text-center px-4">
          <img
            className="p-4 mb-3"
            src="/Screenshot_2026-09-18_191525-removebg-preview.png"
            alt=""
          />

          <h2 className="mb-3">Intraday and F&O trades</h2>

          <p className="text-muted">
            Trade intraday and F&O with competitive brokerage charges. Get fast,
            reliable execution and powerful tools for active trading.
          </p>
        </div>

        <div className="col-4 text-center px-4">
          <img src="/pricingMF.svg" alt="" className="mb-3" />

          <h2 className="mb-3">free direct MF</h2>

          <p className="text-muted">
            Invest in direct mutual funds with zero commission. Build and manage
            your mutual fund portfolio easily and conveniently.
          </p>
        </div>
      </div>
    </div>
  );
}
