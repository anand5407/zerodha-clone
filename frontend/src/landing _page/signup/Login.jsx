import { useState } from "react";
import api from "../../api";

const DASHBOARD_URL =
  import.meta.env.VITE_DASHBOARD_URL ||
  "https://zerodha-clone-pz73.vercel.app";

export default function Login() {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async () => {
    setSubmitted(true);
    setErrorMessage("");

    // Check empty fields
    if (formData.username.trim() === "" || formData.password.trim() === "") {
      return;
    }

    // Both fields have data → API call
    try {
      const { data } = await api.post("/login", formData);
      if (data.success) window.location.assign(DASHBOARD_URL);
    } catch (error) {
      setErrorMessage(error.response?.data?.message || "Unable to log in.");
    }
  };

  return (
    <div className="container min-vh-100 d-flex justify-content-center align-items-center">
      <div
        className="card shadow p-4"
        style={{ maxWidth: "450px", width: "100%" }}
      >
        <h2 className="text-center text-primary mb-4">Login</h2>

        {/* Username */}
        <div className="mb-3">
          <label htmlFor="username" className="form-label">
            Username
          </label>

          <input
            type="text"
            name="username"
            id="username"
            className={`form-control ${
              submitted && formData.username.trim() === ""
                ? "is-invalid"
                : submitted
                  ? "is-valid"
                  : ""
            }`}
            value={formData.username}
            onChange={handleChange}
          />

          {submitted && formData.username.trim() === "" && (
            <div className="invalid-feedback">Please enter your username.</div>
          )}
        </div>

        {/* Password */}
        <div className="mb-4">
          <label htmlFor="password" className="form-label">
            Password
          </label>

          <input
            type="password"
            name="password"
            id="password"
            className={`form-control ${
              submitted && formData.password.trim() === ""
                ? "is-invalid"
                : submitted
                  ? "is-valid"
                  : ""
            }`}
            value={formData.password}
            onChange={handleChange}
          />

          {submitted && formData.password.trim() === "" && (
            <div className="invalid-feedback">Please enter your password.</div>
          )}
        </div>

        <button
          type="button"
          className="btn btn-primary w-100"
          onClick={handleLogin}
        >
          Login
        </button>
        {errorMessage && <div className="text-danger mt-3">{errorMessage}</div>}
      </div>
    </div>
  );
}
