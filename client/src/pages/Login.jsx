
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import {
  FaLock,
  FaUser,
  FaEye,
  FaEyeSlash,
  FaArrowLeft,
  FaCheckCircle,
} from "react-icons/fa";

import "./Login.css";

const AUTH_API = `${import.meta.env.VITE_API_URL}/api/student-auth`;
const Login = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const selectedCourse = location.state?.selectedCourse || null;

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!formData.username.trim() || !formData.password) {
      setError("Please enter your username and password.");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch(`${AUTH_API}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: formData.username.trim().toLowerCase(),
          password: formData.password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(
          data.message || "Invalid username or password."
        );
      }

      // Save student authentication details
      localStorage.setItem("nfskills_student_token", data.token);

      localStorage.setItem(
        "nfskills_student_user",
        JSON.stringify(data.student)
      );

      setSuccess(`Welcome back, ${data.student.name}!`);

      // Open Student Dashboard
      navigate("/student/dashboard", {
        replace: true,
        state: {
          selectedCourse,
        },
      });
    } catch (err) {
      setError(err.message || "Unable to login. Please try again.");
    } finally {
      setLoading(false);
    }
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

            <span className="brand-tag">
              NFskills Institute
            </span>

            <h1>
              {selectedCourse
                ? `Welcome to ${selectedCourse.title}`
                : "Advance Your IT Career"}
            </h1>

            <p>
              Access your courses, recorded lectures,
              assignments and learning resources through
              your personal student portal.
            </p>

            {selectedCourse ? (
              <div className="selected-course-card">
                <img
                  src={selectedCourse.image}
                  alt={selectedCourse.title}
                />

                <div className="selected-course-info">
                  <span className="selected-label">
                    Selected Course
                  </span>

                  <h3>{selectedCourse.title}</h3>

                  <span className="selected-price">
                    {selectedCourse.price}
                  </span>
                </div>
              </div>
            ) : (
              <ul className="login-perks">
                <li>
                  <FaCheckCircle className="perk-icon" />
                  Access Recorded Lectures
                </li>

                <li>
                  <FaCheckCircle className="perk-icon" />
                  Track Your Learning Progress
                </li>

                <li>
                  <FaCheckCircle className="perk-icon" />
                  Access Assignments & Resources
                </li>
              </ul>
            )}

          </div>
        </div>

        {/* Right Login Panel */}
        <div className="login-right">

          <h2>Student Login</h2>

          <p className="form-subtitle">
            Enter the login credentials provided by NFskills Institute.
          </p>

          {error && (
            <div className="alert-box error">
              {error}
            </div>
          )}

          {success && (
            <div className="alert-box success">
              {success}
            </div>
          )}

          <form onSubmit={handleSubmit} className="login-form">

            {/* Username */}
            <div className="input-group">
              <FaUser className="input-icon" />

              <input
                type="text"
                name="username"
                placeholder="Student Username"
                value={formData.username}
                onChange={handleChange}
                autoComplete="username"
                required
              />
            </div>

            {/* Password */}
            <div className="input-group">
              <FaLock className="input-icon" />

              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Temporary Password"
                value={formData.password}
                onChange={handleChange}
                autoComplete="current-password"
                required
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

            <button
              type="submit"
              className="submit-btn"
              disabled={loading}
            >
              {loading ? "Verifying..." : "Login to Student Portal"}
            </button>

          </form>

          <p className="form-subtitle" style={{ marginTop: "20px" }}>
            Don't have login credentials? Please contact NFskills Institute.
          </p>

        </div>
      </div>
    </div>
  );
};

export default Login;
