import { Link } from "react-router-dom";
import "./PrivacyPolicy.css";

function PrivacyPolicy() {
  const sections = [
    {
      title: "1. Information We Collect",
      text: "When you visit the NFSkills IT Institute website, inquire about courses, or enroll in a program, we may collect:",
      list: [
        "Personal details such as your name, email address, and phone number.",
        "Enrollment and account information required to manage course access.",
        "Basic technical data such as browser type, device info, and pages visited to improve site performance.",
      ],
    },
    {
      title: "2. How We Use Your Information",
      text: "We use your information to:",
      list: [
        "Provide, operate, and maintain our online and offline IT training services.",
        "Respond to inquiries, admissions requests, and student support messages.",
        "Share course updates, schedules, and important policy notices.",
        "Protect website security and prevent unauthorized access or misuse.",
      ],
    },
    {
      title: "3. Payments & Billing Security",
      text: "Course fees are processed through authorized payment channels as specified by NFSkills. We do not store full card credentials on our website servers.",
    },
    {
      title: "4. Cookies & Analytics",
      text: "We may use cookies or similar browser storage to remember preferences, maintain session stability, and understand overall traffic trends. You can manage or disable cookies in your browser settings.",
    },
    {
      title: "5. Sharing of Information",
      text: "We do not sell your personal information. Information may only be shared with trusted service providers supporting operations (such as hosting or payment processing) or when required by law.",
    },
    {
      title: "6. Data Retention & Security",
      text: "We take reasonable technical and organizational measures to protect your data against unauthorized access, alteration, or disclosure, and retain records only as long as needed for educational, operational, or legal purposes.",
    },
    {
      title: "7. Third-Party Links",
      text: "Our website may contain links to external sites or social platforms. NFSkills IT Institute is not responsible for the privacy practices or content of third-party websites.",
    },
    {
      title: "8. Your Rights & Contact",
      text: "You may request to review, update, or correct your contact details by reaching out to us:",
      list: [
        "Email: info@nfskills.com",
        "Phone: +91 9594073820",
        "Location: Mankhurd, Mumbai, India",
      ],
    },
    {
      title: "9. Policy Updates & Governing Law",
      text: "We may update this Privacy Policy periodically; changes take effect upon posting on this page. This policy is governed by the laws of India, with jurisdiction in Mumbai, India.",
    },
  ];

  return (
    <div className="privacy-page">
      {/* Hero Section */}
      <section className="privacy-hero">
        <div className="privacy-hero-content">
          <nav className="privacy-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="separator">/</span>
            <span className="current">Privacy Policy</span>
          </nav>

          <span className="privacy-tag">LEGAL &amp; COMPLIANCE</span>
          <h1>Privacy Policy</h1>
          <p>
            How NFSkills IT Institute collects, uses, and protects your
            information across our website and training programs.
          </p>
          <span className="privacy-effective">Effective Date: 2024</span>
        </div>
      </section>

      {/* Policy Content */}
      <section className="privacy-container">
        <div className="privacy-card-wrap">
          <div className="privacy-intro">
            <p>
              This Privacy Policy explains how <strong>NFSkills IT Institute</strong>{" "}
              handles personal information when you access our website or use our
              services. Your use of our services is also subject to our Terms and
              Conditions.
            </p>
          </div>

          <div className="privacy-sections">
            {sections.map((section, index) => (
              <article className="privacy-section" key={index}>
                <h2>{section.title}</h2>
                <p>{section.text}</p>
                {section.list && (
                  <ul>
                    {section.list.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="privacy-cta">
        <h2>Have questions about your privacy?</h2>
        <p>
          Contact our team or review our courses to get started with NFSkills.
        </p>
        <div className="privacy-actions">
          <Link to="/contact" className="privacy-btn">
            Contact Us
          </Link>
          <Link to="/courses" className="privacy-btn-outline">
            Explore Courses →
          </Link>
        </div>
      </section>
    </div>
  );
}

export default PrivacyPolicy;