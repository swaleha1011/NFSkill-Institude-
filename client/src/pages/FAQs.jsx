import { useState } from "react";
import { Link } from "react-router-dom";
import "./FAQs.css";

function FAQs() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqList = [
    {
      question: "1. What is NFSkills?",
      answer:
        "NFSkills is a professional skill development platform offering industry-relevant courses, practical training, and career-oriented learning programs to help individuals upskill and grow professionally.",
    },
    {
      question: "2. What types of courses does NFSkills offer?",
      answer: "NFSkills offers courses in:",
      list: [
        "IT & Software Skills",
        "Cloud Computing",
        "Web Development",
        "Digital Marketing",
        "Professional & Career Skills",
        "Certification-oriented training",
      ],
    },
    {
      question: "3. Who can enroll in NFSkills courses?",
      answer: "Our courses are suitable for:",
      list: [
        "Students",
        "Fresh graduates",
        "Working professionals",
        "Career switchers",
        "Entrepreneurs",
        "Anyone interested in learning new skills can enroll.",
      ],
    },
    {
      question: "4. Will I receive a certificate after course completion?",
      answer:
        "Yes. Upon successful completion of the course, you will receive a course completion certificate from NFSkills.",
    },
    {
      question: "5. Are the courses project-based?",
      answer: "Yes. Most courses include:",
      list: [
        "Hands-on projects",
        "Real-world case studies",
        "Practical assignments",
      ],
      note: "This helps learners gain industry-ready experience.",
    },
    {
      question: "6. Is there any refund policy?",
      answer:
        "Yes. Refund eligibility and conditions are mentioned in our Refund Policy page. Please review it before enrolling.",
    },
    {
      question: "7. Do you provide placement or career support?",
      answer: "Some courses include:",
      list: [
        "Career guidance",
        "Resume building",
        "Interview preparation",
        "Job assistance (where applicable)",
      ],
      note: "Details vary by course.",
    },
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="faqs-page">
      {/* Hero Section */}
      <section className="faqs-hero">
        <div className="faqs-hero-content">
          <nav className="faqs-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="separator">/</span>
            <span className="current">FAQs</span>
          </nav>

          <span className="faqs-tag">HELP CENTER</span>
          <h1>Frequently Asked Questions</h1>
          <p>
            Find answers to common questions about NFSkills courses,
            certifications, projects, and career support.
          </p>
        </div>
      </section>

      {/* Accordion Section */}
      <section className="faqs-container">
        <div className="faqs-list">
          {faqList.map((faq, index) => (
            <div
              className={`faq-item ${openIndex === index ? "active" : ""}`}
              key={index}
            >
              <button
                className="faq-question"
                onClick={() => toggleFAQ(index)}
                aria-expanded={openIndex === index}
              >
                <span>{faq.question}</span>
                <span className="faq-icon">
                  {openIndex === index ? "−" : "+"}
                </span>
              </button>

              {openIndex === index && (
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                  {faq.list && (
                    <ul>
                      {faq.list.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  )}
                  {faq.note && <p className="faq-note">{faq.note}</p>}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="faqs-cta">
        <h2>Still have questions?</h2>
        <p>Explore our courses or reach out to our team for guidance.</p>
        <Link to="/courses" className="faqs-btn">
          Explore Our Courses →
        </Link>
      </section>
    </div>
  );
}

export default FAQs;