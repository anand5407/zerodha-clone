import React from "react";

export default function Hero() {
  return (
    <div className="bg-primary text-white ">
      <div className="container py-5">
        {/* Top section */}
        <div className="row mb-5">
          <div className="col-6">
            <h5>Support Portal</h5>
          </div>

          <div className="col-6 text-end">
            <a href="#" className="text-white">
              Track Tickets
            </a>
          </div>
        </div>

        {/* Main section */}
        <div className="row">
          {/* Left section */}
          <div className="col-md-5">
            <h4 className="mb-4">
              Search for an answer or browse help topics
              <br />
              to create a ticket
            </h4>

            {/* Simple input - NOT a form */}
            <input
              type="text"
              className="form-control mb-3"
              placeholder="Eg: how do i activate F&O, why is my order getting rejected.."
              style={{ height: "80px", width: "500px" }}
            />

            <div>
              <a href="#" className="text-white me-3">
                Track account opening
              </a>

              <a href="#" className="text-white me-3">
                Track segment activation
              </a>

              <a href="#" className="text-white">
                Intraday
              </a>

              <br />

              <a href="#" className="text-white me-3">
                margins
              </a>

              <a href="#" className="text-white">
                Kite user manual
              </a>
            </div>
          </div>
          <div className="col-2"></div>
          {/* Right section */}
          <div className="col-md-5">
            <h4>Featured</h4>

            <ol>
              <li>
                <a href="#" className="text-white">
                  Current Takeovers and Delisting - January 2024
                </a>
              </li>

              <li>
                <a href="#" className="text-white">
                  Latest Intraday leverages - MIS & CO
                </a>
              </li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
