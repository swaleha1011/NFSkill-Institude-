import React from "react";
import {
  FaLaptopCode,
  FaChalkboardTeacher,
  FaCertificate,
  FaBriefcase,
  FaUsers,
  FaHeadset,
} from "react-icons/fa";
import "./WhyChooseUs.css";

const reasons = [
  {
    id: 1,
    icon: <FaLaptopCode />,
    title: "100% Hands-On Labs",
    description:
      "Learn by doing with real-world cloud environments, live servers, and practical projects instead of just theory.",
  },
  {
    id: 2,
    icon: <FaChalkboardTeacher />,
    title: "Industry-Expert Trainers",
    description:
      "Get mentored by certified professionals with years of experience in Cloud, Cybersecurity, Networking, and Development.",
  },
  {
    id: 3,
    icon: <FaCertificate />,
    title: "Certification-Ready Curriculum",
    description:
      "Courses are structured around global standards to prepare you for AWS, Microsoft Azure, Linux, and security certifications.",
  },
  {
    id: 4,
    icon: <FaBriefcase />,
    title: "Career & Placement Support",
    description:
      "Resume building, mock interviews, and dedicated guidance to help you land roles like Cloud Engineer, SOC Analyst, or Developer.",
  },
  {
    id: 5,
    icon: <FaUsers />,
    title: "Small Batch Sizes",
    description:
      "Personalized attention in both classroom and online training sessions so every student's doubts are cleared on the spot.",
  },
  {
    id: 6,
    icon: <FaHeadset />,
    title: "Flexible Learning & Support",
    description:
      "Choose between classroom and online modes with continuous mentor support to match your schedule and learning pace.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="why-section">
      <div className="why-header">
        <span className="why-subtitle">Why NFskills Institute</span>
        <h2>Why Choose Us</h2>
        <p>
          We bridge the gap between classroom learning and real-world IT careers
          with practical, job-ready training.
        </p>
      </div>

      <div className="why-grid">
        {reasons.map((item) => (
          <div className="why-card" key={item.id}>
            <div className="why-icon">{item.icon}</div>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WhyChooseUs;