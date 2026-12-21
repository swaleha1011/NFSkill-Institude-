import React, { useState } from "react";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaCheckCircle,
} from "react-icons/fa";
import "./Contact.css";

const MAX_MESSAGE_LENGTH = 180;

const Contact = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  });
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "message" && value.length > MAX_MESSAGE_LENGTH) {
      return;
    }

    setFormData({ ...formData, [name]: value });
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!formData.email.trim()) {
      setError("Please enter your Email Address.");
      return;
    }

    if (!formData.firstName.trim()) {
      setError("Please enter your First Name.");
      return;
    }

    setSubmitted(true);
  };

  const handleReset = () => {
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      message: "",
    });
    setSubmitted(false);
    setError("");
  };

  return (
    <section className="contact-page">
      <div className="contact-header">
        <span className="contact-kicker">Contact For Any Query</span>
        <h1>Get In Touch</h1>
        <p>
          Advance your IT career with NFSkills! Learn Cyber Security, Azure,
          AWS, Linux, and more from experts. Gain practical skills and hands-on
          experience. Contact us today to start your journey toward success!
        </p>
      </div>

      <div className="contact-container">
        {/* Left Info Cards */}
        <div className="contact-info-panel">
          <div className="contact-info-card">
            <div className="contact-icon">
              <FaMapMarkerAlt />
            </div>
            <div>
              <h3>Office</h3>
              <p>Beside Noor Masjid, Cheeta Champ, Mumbai, India</p>
            </div>
          </div>

          <div className="contact-info-card">
            <div className="contact-icon">
              <FaPhoneAlt />
            </div>
            <div>
              <h3>Mobile</h3>
              <p>
                <a href="tel:+919594073820">+91 95940 73820</a>
              </p>
            </div>
          </div>

          <div className="contact-info-card">
            <div className="contact-icon">
              <FaEnvelope />
            </div>
            <div>
              <h3>Email</h3>
              <p>
                <a href="mailto:nfskillsd@gmail.com">nfskillsd@gmail.com</a>
              </p>
            </div>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="contact-form-panel">
          {error && <div className="contact-alert error">{error}</div>}

          {submitted ? (
            <div className="contact-success-box">
              <FaCheckCircle className="success-icon" />
              <h3>Thank You!</h3>
              <p>
                Thanks, <strong>{formData.firstName}</strong>. Your inquiry has
                been submitted. Our team will contact you soon at{" "}
                <strong>{formData.email}</strong>.
              </p>
              <button
                type="button"
                className="contact-submit-btn"
                onClick={handleReset}
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="contact-row">
                <div className="contact-field">
                  <label htmlFor="firstName">First Name</label>
                  <input
                    id="firstName"
                    type="text"
                    name="firstName"
                    placeholder="First Name"
                    value={formData.firstName}
                    onChange={handleChange}
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="lastName">Last Name</label>
                  <input
                    id="lastName"
                    type="text"
                    name="lastName"
                    placeholder="Last Name"
                    value={formData.lastName}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="contact-field">
                <label htmlFor="email">
                  Email Address <span className="required-star">*</span>
                </label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="phone">Phone Number</label>
                <div className="phone-input-wrapper">
                  <span className="country-code">India +91</span>
                  <input
                    id="phone"
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="contact-field">
                <div className="label-with-counter">
                  <label htmlFor="message">Message</label>
                  <span className="char-counter">
                    {formData.message.length} / {MAX_MESSAGE_LENGTH}
                  </span>
                </div>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  placeholder="Message"
                  value={formData.message}
                  onChange={handleChange}
                  maxLength={MAX_MESSAGE_LENGTH}
                />
              </div>

              <button type="submit" className="contact-submit-btn">
                <FaPaperPlane /> Submit
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default Contact;