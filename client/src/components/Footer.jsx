
import React from "react";
import {
  FaFacebookF,
  FaYoutube,
  FaWhatsapp,
  FaLinkedinIn,
  FaInstagram,
  FaPaperPlane,
  FaPhoneAlt,
  FaEnvelope,
  FaChevronUp,
} from "react-icons/fa";

import "./Footer.css";

const slides = [
  {
    image: "/images/footer1.jpg",
    text: "Our mission is to provide high-quality, practical education that bridges the gap between theory and real-world application.",
  },
  {
    image: "/images/footer2.jpg",
    text: "Whether you're looking to develop expertise in any course, NFSkills offers a comprehensive range of courses designed to meet the demands of the modern workplace.",
  },
  {
    image: "/images/footer3.jpg",
    text: "At NFSkills, we believe in practical learning, industry-focused training and building skills for a successful career.",
  },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="site-footer">

      <div className="footer-inner">

        {/* Column 1: Quick Links */}
        <div className="footer-col">
          <h3>Quick Links</h3>

          <ul className="footer-links">
            <li><a href="/about">About us</a></li>
            <li><a href="/contact">Contact us</a></li>
            <li><a href="/privacy-policy">Privacy Policy</a></li>
            <li><a href="/faqs">FAQ's</a></li>
          </ul>
        </div>

        {/* Column 2: Contact Details */}
        <div className="footer-col">
          <h3>Contact</h3>

          <ul className="contact-list">
            <li>
              <FaPaperPlane className="contact-icon" />
              <span>Mankhurd, Mumbai, India</span>
            </li>

            <li>
              <FaPhoneAlt className="contact-icon" />
              <a href="tel:+919594073820">
                +91 9594073820
              </a>
            </li>

            <li>
              <FaEnvelope className="contact-icon" />
              <a href="mailto:info@nfskills.com">
                info@nfskills.com
              </a>
            </li>
          </ul>

          {/* Social Media */}
          <div className="social-row" aria-label="Social links">

            <a
              className="social-btn fb"
              href="https://www.facebook.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <FaFacebookF />
            </a>

            <a
              className="social-btn yt"
              href="https://www.youtube.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
            >
              <FaYoutube />
            </a>

            <a
              className="social-btn wa"
              href="https://wa.me/919594073820"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
            >
              <FaWhatsapp />
            </a>

            <a
              className="social-btn li"
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedinIn />
            </a>

            <a
              className="social-btn ig"
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <FaInstagram />
            </a>

          </div>
        </div>

        {/* Column 3: Automatic Image Slider */}
        <div className="footer-col">

          <div
            id="footerCarousel"
            className="carousel slide footer-carousel-box"
            data-bs-ride="carousel"
            data-bs-interval="3500"
          >

            {/* Slider Indicators */}
            <div className="carousel-indicators">
              {slides.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  data-bs-target="#footerCarousel"
                  data-bs-slide-to={index}
                  className={index === 0 ? "active" : ""}
                  aria-current={
                    index === 0 ? "true" : undefined
                  }
                  aria-label={`Slide ${index + 1}`}
                />
              ))}
            </div>

            {/* Slider Images and Text */}
            <div className="carousel-inner">

              {slides.map((slide, index) => (
                <div
                  key={index}
                  className={`carousel-item ${
                    index === 0 ? "active" : ""
                  }`}
                >

                  <img
                    src={slide.image}
                    className="d-block w-100 footer-slide-img"
                    alt={`NFSkills Slide ${index + 1}`}
                  />

                  <div className="carousel-caption footer-slide-overlay">
                    <p>{slide.text}</p>
                  </div>

                </div>
              ))}

            </div>

            {/* Previous Button */}
            <button
              className="carousel-control-prev"
              type="button"
              data-bs-target="#footerCarousel"
              data-bs-slide="prev"
            >
              <span
                className="carousel-control-prev-icon"
                aria-hidden="true"
              />
              <span className="visually-hidden">
                Previous
              </span>
            </button>

            {/* Next Button */}
            <button
              className="carousel-control-next"
              type="button"
              data-bs-target="#footerCarousel"
              data-bs-slide="next"
            >
              <span
                className="carousel-control-next-icon"
                aria-hidden="true"
              />
              <span className="visually-hidden">
                Next
              </span>
            </button>

          </div>
        </div>

      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} NFskills.
          All rights reserved.
        </p>
      </div>

      {/* Scroll To Top */}
      <button
        type="button"
        className="scroll-top"
        onClick={scrollToTop}
        aria-label="Scroll to top"
      >
        <FaChevronUp />
      </button>

    </footer>
  );
}
