import React from "react";

export default function Footer() {
  return (
    <div
      className="container border-top mt-5"
      style={{ backgroundColor: "#fff" }}
    >
      <div className="row">
        {/* Logo */}
        <div className="col-3 mt-4">
          <img src="/logo.svg" alt="logo" style={{ width: "30%" }} />

          <p className="mt-3">
            © 2010 - 2026, Zerodha Broking Ltd. <br />
            All rights reserved.
          </p>

          <i className="fa-brands fa-instagram p-3"></i>
          <i className="fa-brands fa-facebook p-3"></i>
          <i className="fa-brands fa-linkedin-in p-3"></i>
          <i className="fa-brands fa-square-x-twitter p-3"></i>
        </div>

        {/* Company */}
        <div className="col-3 mt-4">
          <ul className="list-unstyled">
            <p className="mb-3">Company</p>

            <li className="mb-3">
              <a href="/" className="text-secondary text-decoration-none">
                About
              </a>
            </li>
            <li className="mb-3">
              <a href="/" className="text-secondary text-decoration-none">
                Pricing
              </a>
            </li>
            <li className="mb-3">
              <a href="/" className="text-secondary text-decoration-none">
                Referral Program
              </a>
            </li>
            <li className="mb-3">
              <a href="/" className="text-secondary text-decoration-none">
                Careers
              </a>
            </li>
            <li className="mb-3">
              <a href="/" className="text-secondary text-decoration-none">
                Zerodha.tech
              </a>
            </li>
            <li className="mb-3">
              <a href="/" className="text-secondary text-decoration-none">
                Press & Media
              </a>
            </li>
            <li className="mb-3">
              <a href="/" className="text-secondary text-decoration-none">
                Zerodha Cares
              </a>
            </li>
          </ul>
        </div>

        {/* Support */}
        <div className="col-3 mt-4">
          <ul className="list-unstyled">
            <p className="mb-3">Support</p>

            <li className="mb-3">
              <a href="/" className="text-secondary text-decoration-none">
                Contact Us
              </a>
            </li>
            <li className="mb-3">
              <a href="/" className="text-secondary text-decoration-none">
                Support Portal
              </a>
            </li>
            <li className="mb-3">
              <a href="/" className="text-secondary text-decoration-none">
                Downloads
              </a>
            </li>
            <li className="mb-3">
              <a href="/" className="text-secondary text-decoration-none">
                Videos
              </a>
            </li>
            <li className="mb-3">
              <a href="/" className="text-secondary text-decoration-none">
                Market Overview
              </a>
            </li>
          </ul>
        </div>

        {/* Account */}
        <div className="col-3 mt-4">
          <ul className="list-unstyled">
            <p className="mb-3">Account</p>

            <li className="mb-3">
              <a href="/" className="text-secondary text-decoration-none">
                Open an Account
              </a>
            </li>
            <li className="mb-3">
              <a href="/" className="text-secondary text-decoration-none">
                Fund Transfer
              </a>
            </li>
            <li className="mb-3">
              <a href="/" className="text-secondary text-decoration-none">
                Console
              </a>
            </li>
            <li className="mb-3">
              <a href="/" className="text-secondary text-decoration-none">
                Kite
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
