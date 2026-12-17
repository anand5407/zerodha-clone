import React from "react";

export default function CreateTicket() {
  return (
    <div className="container mt-5">
      <h2 className="mb-5 p-3 fs-5 fw-normal">
        To create a ticket, select a relevant topic
      </h2>

      <div
        className="accordion accordion-flush"
        id="accordionFlushExample mt-5"
      >
        {/* Open Account */}
        <div className="accordion-item">
          <h2 className="accordion-header">
            <button
              className="accordion-button collapsed fw-normal fs-6"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#flush-collapse-one"
              aria-expanded="false"
              aria-controls="flush-collapse-one"
            >
              <i className="fa-solid fa-user-plus text-primary me-3"></i>
              Open Account
            </button>
          </h2>

          <div
            id="flush-collapse-one"
            className="accordion-collapse collapse"
            data-bs-parent="#accordionFlushExample"
          >
            <div className="accordion-body ps-5">
              <ul className="list-unstyled fw-normal small">
                <li className="mb-3">
                  <a href="#" className="text-dark text-decoration-none">
                    <i className="fa-solid fa-user text-primary me-2"></i>
                    Resident individual
                  </a>
                </li>

                <li className="mb-3">
                  <a href="#" className="text-dark text-decoration-none">
                    <i className="fa-solid fa-child text-primary me-2"></i>
                    Minor
                  </a>
                </li>

                <li className="mb-3">
                  <a href="#" className="text-dark text-decoration-none">
                    <i className="fa-solid fa-globe text-primary me-2"></i>
                    Non-resident Indian
                  </a>
                </li>

                <li>
                  <a href="#" className="text-dark text-decoration-none">
                    <i className="fa-solid fa-book text-primary me-2"></i>
                    Glossary
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Your Zerodha Account */}
        <div className="accordion-item">
          <h2 className="accordion-header">
            <button
              className="accordion-button collapsed fw-normal fs-6"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#flush-collapse-two"
              aria-expanded="false"
              aria-controls="flush-collapse-two"
            >
              <i className="fa-solid fa-circle-user text-primary me-3"></i>
              Your Zerodha account
            </button>
          </h2>

          <div
            id="flush-collapse-two"
            className="accordion-collapse collapse"
            data-bs-parent="#accordionFlushExample"
          >
            <div className="accordion-body ps-5">
              <ul className="list-unstyled fw-normal small">
                <li className="mb-3">
                  <a href="#" className="text-dark text-decoration-none">
                    <i className="fa-solid fa-id-card text-primary me-2"></i>
                    Your profile
                  </a>
                </li>

                <li className="mb-3">
                  <a href="#" className="text-dark text-decoration-none">
                    <i className="fa-solid fa-pen-to-square text-primary me-2"></i>
                    Account modification
                  </a>
                </li>

                <li className="mb-3">
                  <a href="#" className="text-dark text-decoration-none">
                    <i className="fa-solid fa-user-check text-primary me-2"></i>
                    Nomination
                  </a>
                </li>

                <li>
                  <a href="#" className="text-dark text-decoration-none">
                    <i className="fa-solid fa-right-left text-primary me-2"></i>
                    Transfer and conversion of securities
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Kite */}
        <div className="accordion-item">
          <h2 className="accordion-header">
            <button
              className="accordion-button collapsed fw-normal fs-6"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#flush-collapse-three"
              aria-expanded="false"
              aria-controls="flush-collapse-three"
            >
              <i className="fa-solid fa-chart-line text-primary me-3"></i>
              Kite
            </button>
          </h2>

          <div
            id="flush-collapse-three"
            className="accordion-collapse collapse"
            data-bs-parent="#accordionFlushExample"
          >
            <div className="accordion-body ps-5">
              <ul className="list-unstyled fw-normal small">
                <li className="mb-3">
                  <a href="#" className="text-dark text-decoration-none">
                    <i className="fa-solid fa-arrow-trend-up text-primary me-2"></i>
                    IPO
                  </a>
                </li>

                <li className="mb-3">
                  <a href="#" className="text-dark text-decoration-none">
                    <i className="fa-solid fa-circle-question text-primary me-2"></i>
                    Trading FAQ
                  </a>
                </li>

                <li className="mb-3">
                  <a href="#" className="text-dark text-decoration-none">
                    <i className="fa-solid fa-chart-column text-primary me-2"></i>
                    Charts and orders
                  </a>
                </li>

                <li>
                  <a href="#" className="text-dark text-decoration-none">
                    <i className="fa-solid fa-circle-info text-primary me-2"></i>
                    General
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Funds */}
        <div className="accordion-item">
          <h2 className="accordion-header">
            <button
              className="accordion-button collapsed fw-normal fs-6"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#flush-collapse-four"
              aria-expanded="false"
              aria-controls="flush-collapse-four"
            >
              <i className="fa-solid fa-wallet text-primary me-3"></i>
              Funds
            </button>
          </h2>

          <div
            id="flush-collapse-four"
            className="accordion-collapse collapse"
            data-bs-parent="#accordionFlushExample"
          >
            <div className="accordion-body ps-5">
              <ul className="list-unstyled fw-normal small">
                <li className="mb-3">
                  <a href="#" className="text-dark text-decoration-none">
                    <i className="fa-solid fa-circle-plus text-primary me-2"></i>
                    Add money
                  </a>
                </li>

                <li className="mb-3">
                  <a href="#" className="text-dark text-decoration-none">
                    <i className="fa-solid fa-money-bill-transfer text-primary me-2"></i>
                    Withdrawal
                  </a>
                </li>

                <li>
                  <a href="#" className="text-dark text-decoration-none">
                    <i className="fa-solid fa-building-columns text-primary me-2"></i>
                    Add bank account
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Console */}
        <div className="accordion-item">
          <h2 className="accordion-header">
            <button
              className="accordion-button collapsed fw-normal fs-6"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#flush-collapse-five"
              aria-expanded="false"
              aria-controls="flush-collapse-five"
            >
              <i className="fa-solid fa-desktop text-primary me-3"></i>
              Console
            </button>
          </h2>

          <div
            id="flush-collapse-five"
            className="accordion-collapse collapse"
            data-bs-parent="#accordionFlushExample"
          >
            <div className="accordion-body ps-5">
              <ul className="list-unstyled fw-normal small">
                <li className="mb-3">
                  <a href="#" className="text-dark text-decoration-none">
                    <i className="fa-solid fa-chart-pie text-primary me-2"></i>
                    Portfolio
                  </a>
                </li>

                <li className="mb-3">
                  <a href="#" className="text-dark text-decoration-none">
                    <i className="fa-solid fa-file-invoice text-primary me-2"></i>
                    Funds and statements
                  </a>
                </li>

                <li className="mb-3">
                  <a href="#" className="text-dark text-decoration-none">
                    <i className="fa-solid fa-user text-primary me-2"></i>
                    Profile
                  </a>
                </li>

                <li>
                  <a href="#" className="text-dark text-decoration-none">
                    <i className="fa-solid fa-layer-group text-primary me-2"></i>
                    Segments
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Coin */}
        <div className="accordion-item">
          <h2 className="accordion-header">
            <button
              className="accordion-button collapsed fw-normal fs-6"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#flush-collapse-six"
              aria-expanded="false"
              aria-controls="flush-collapse-six"
            >
              <i className="fa-solid fa-coins text-primary me-3"></i>
              Coin
            </button>
          </h2>

          <div
            id="flush-collapse-six"
            className="accordion-collapse collapse"
            data-bs-parent="#accordionFlushExample"
          >
            <div className="accordion-body ps-5">
              <ul className="list-unstyled fw-normal small">
                <li className="mb-3">
                  <a href="#" className="text-dark text-decoration-none">
                    <i className="fa-solid fa-chart-simple text-primary me-2"></i>
                    Mutual fund
                  </a>
                </li>

                <li className="mb-3">
                  <a href="#" className="text-dark text-decoration-none">
                    <i className="fa-solid fa-piggy-bank text-primary me-2"></i>
                    NPS
                  </a>
                </li>

                <li className="mb-3">
                  <a href="#" className="text-dark text-decoration-none">
                    <i className="fa-solid fa-building-columns text-primary me-2"></i>
                    FD
                  </a>
                </li>

                <li className="mb-3">
                  <a href="#" className="text-dark text-decoration-none">
                    <i className="fa-solid fa-credit-card text-primary me-2"></i>
                    Payment and order
                  </a>
                </li>

                <li>
                  <a href="#" className="text-dark text-decoration-none">
                    <i className="fa-solid fa-circle-info text-primary me-2"></i>
                    General
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
