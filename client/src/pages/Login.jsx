import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  FaEnvelope,
  FaLock,
  FaUser,
  FaPhone,
  FaEye,
  FaEyeSlash,
  FaArrowLeft,
  FaCheckCircle,
} from "react-icons/fa";
import "./Login.css";

const Login = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const selectedCourse = location.state?.selectedCourse || null;

  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!formData.email || !formData.password) {
      setError("Please fill in your email and password.");
      return;
    }

    if (!isLogin && (!formData.name || !formData.phone)) {
      setError("Please complete all required fields to create an account.");
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    // Replace this with your actual backend API call later
    setSuccess(
      isLogin
        ? `Welcome back! Logged in as ${formData.email}.`
        : `Account created for ${formData.name}! Ready to enroll.`
    );
  };

  return (
    <div className="login-page">
      <div className="login-container">
        {/* Left Branding Panel */}
        <div className="login-left">
          <button
            className="back-btn"
            onClick={() => navigate(-1)}
            type="button"
          >
            <FaArrowLeft /> Back
          </button>

          <div className="login-brand-content">
            <span className="brand-tag">NFskills Institute</span>
            <h1>
              {selectedCourse
                ? `Enroll in ${selectedCourse.title}`
                : "Advance Your IT Career"}
            </h1>
            <p>
              Access hands-on cloud labs, live mentor sessions, and
              certification-ready training programs.
            </p>

            {selectedCourse ? (
              <div className="selected-course-card">
                <img
                  src={selectedCourse.image}
                  alt={selectedCourse.title}
                />
                <div className="selected-course-info">
                  <span className="selected-label">Selected Course</span>
                  <h3>{selectedCourse.title}</h3>
                  <span className="selected-price">
                    {selectedCourse.price}
                  </span>
                </div>
              </div>
            ) : (
              <ul className="login-perks">
                <li>
                  <FaCheckCircle className="perk-icon" /> 100% Practical Hands-On Labs
                </li>
                <li>
                  <FaCheckCircle className="perk-icon" /> Industry-Certified Trainers
                </li>
                <li>
                  <FaCheckCircle className="perk-icon" /> Career & Placement Guidance
                </li>
              </ul>
            )}
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="login-right">
          <div className="form-toggle">
            <button
              type="button"
              className={isLogin ? "toggle-btn active" : "toggle-btn"}
              onClick={() => {
                setIsLogin(true);
                setError("");
                setSuccess("");
              }}
            >
              Login
            </button>
            <button
              type="button"
              className={!isLogin ? "toggle-btn active" : "toggle-btn"}
              onClick={() => {
                setIsLogin(false);
                setError("");
                setSuccess("");
              }}
            >
              Sign Up
            </button>
          </div>

          <h2>{isLogin ? "Welcome Back" : "Create Account"}</h2>
          <p className="form-subtitle">
            {isLogin
              ? "Sign in to continue to your dashboard and courses."
              : "Register now to start learning with NFskills Institute."}
          </p>

          {error && <div className="alert-box error">{error}</div>}
          {success && <div className="alert-box success">{success}</div>}

          <form onSubmit={handleSubmit} className="login-form">
            {!isLogin && (
              <>
                <div className="input-group">
                  <FaUser className="input-icon" />
                  <input
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    value={formData.name}
                    onChange={handleChange}
                  />
                </div>
                <div className="input-group">
                  <FaPhone className="input-icon" />
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>
              </>
            )}

            <div className="input-group">
              <FaEnvelope className="input-icon" />
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div className="input-group">
              <FaLock className="input-icon" />
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
              />
              <button
                type="button"
                className="eye-btn"
                onClick={() => setShowPassword(!showPassword)}
                aria-label="Toggle password visibility"
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>

            {isLogin && (
              <div className="form-options">
                <label className="remember-me">
                  <input type="checkbox" /> Remember me
                </label>
                <a href="#forgot" className="forgot-link">
                  Forgot password?
                </a>
              </div>
            )}

            <button type="submit" className="submit-btn">
              {isLogin
                ? selectedCourse
                  ? "Login & Continue to Enroll"
                  : "Login"
                : "Create Account"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;