import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api";

const DASHBOARD_URL =
  import.meta.env.VITE_DASHBOARD_URL ||
  "https://zerodha-clone-pz73.vercel.app";

export default function SignUp() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSignUp = async () => {
    setSubmitted(true);

    let newErrors = {};

    // Username
    if (formData.username.length < 3) {
      newErrors.username = "Username must be at least 3 characters.";
    }

    // Email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(formData.email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    // Password
    const passwordPattern =
      /^(?=.*[A-Za-z])(?=.*[0-9])(?=.*[^A-Za-z0-9])[A-Za-z0-9!@#$%^&*]{8,16}$/;

    if (!passwordPattern.test(formData.password)) {
      newErrors.password =
        "Password must be 8–16 characters with letters, numbers and special characters.";
    }

    // Confirm password
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match.";
    }

    setErrors(newErrors);

    // Don't call API if validation fails
    if (Object.keys(newErrors).length > 0) {
      return;
    }

    // API call
    try {
      const { data } = await api.post("/signup", formData);
      if (data.success) window.location.assign(DASHBOARD_URL);
    } catch (error) {
      setErrors((currentErrors) => ({
        ...currentErrors,
        submit: error.response?.data?.message || "Unable to create account.",
      }));
    }
  };

  return (
    <div className="container min-vh-100 d-flex justify-content-center align-items-center">
      <div
        className="card shadow p-4"
        style={{ maxWidth: "450px", width: "100%" }}
      >
        <h2 className="text-center text-primary mb-4">Create Account</h2>

        {/* Username */}
        <div className="mb-3">
          <label className="form-label">Username</label>

          <input
            type="text"
            name="username"
            className={`form-control ${
              submitted ? (errors.username ? "is-invalid" : "is-valid") : ""
            }`}
            value={formData.username}
            onChange={handleChange}
          />

          {submitted && errors.username && (
            <div className="invalid-feedback">{errors.username}</div>
          )}

          {submitted && !errors.username && (
            <div className="valid-feedback">Looks good!</div>
          )}
        </div>

        {/* Email */}
        <div className="mb-3">
          <label className="form-label">Email</label>

          <input
            type="email"
            name="email"
            className={`form-control ${
              submitted ? (errors.email ? "is-invalid" : "is-valid") : ""
            }`}
            value={formData.email}
            onChange={handleChange}
          />

          {submitted && errors.email && (
            <div className="invalid-feedback">{errors.email}</div>
          )}

          {submitted && !errors.email && (
            <div className="valid-feedback">Looks good!</div>
          )}
        </div>

        {/* Password */}
        <div className="mb-3">
          <label className="form-label">Password</label>

          <input
            type="password"
            name="password"
            className={`form-control ${
              submitted ? (errors.password ? "is-invalid" : "is-valid") : ""
            }`}
            value={formData.password}
            onChange={handleChange}
          />

          {submitted && errors.password && (
            <div className="invalid-feedback">{errors.password}</div>
          )}

          {submitted && !errors.password && (
            <div className="valid-feedback">Strong password!</div>
          )}
        </div>

        {/* Confirm Password */}
        <div className="mb-3">
          <label className="form-label">Confirm Password</label>

          <input
            type="password"
            name="confirmPassword"
            className={`form-control ${
              submitted
                ? errors.confirmPassword
                  ? "is-invalid"
                  : "is-valid"
                : ""
            }`}
            value={formData.confirmPassword}
            onChange={handleChange}
          />

          {submitted && errors.confirmPassword && (
            <div className="invalid-feedback">{errors.confirmPassword}</div>
          )}

          {submitted && !errors.confirmPassword && (
            <div className="valid-feedback">Passwords match!</div>
          )}
        </div>

        <button
          type="button"
          className="btn btn-primary w-100"
          onClick={handleSignUp}
        >
          Sign Up
        </button>

        {errors.submit && (
          <div className="text-danger mt-3">{errors.submit}</div>
        )}

        <Link to="/login">Already have an account? Click to login</Link>
      </div>
    </div>
  );
}
