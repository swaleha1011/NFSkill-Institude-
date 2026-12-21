import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Courses.css";

const coursesData = [
  {
    id: "aws",
    title: "AWS",
    price: "₹60,000.00",
    category: "Digital product",
    image: "/images/aws.webp",
    shortDesc:
      "NFskills Institute’s AWS course provides hands-on training in cloud management, virtual networking, and essential AWS services, equipping you with the skills needed to begin a strong career in cloud technology and enterprise solutions.",
    fullDesc: [
      "NFskills Institute’s Azure Fundamentals course delivers a comprehensive, hands-on learning experience designed to build a solid foundation in Microsoft Azure. Through practical exercises and real-world labs, learners explore cloud management techniques, virtual network configuration, compute and storage services, and key Azure tools used across modern enterprises.",
      "The course emphasizes practical skills that prepare you to confidently deploy, manage, and optimize Azure resources in professional environments. Whether you’re entering the cloud field or strengthening your IT skillset, this program equips you with the expertise required for a successful career in cloud technology, infrastructure management, and enterprise-level cloud solutions.",
    ],
  },
  {
    id: "azure",
    title: "Azure",
    price: "₹60,000.00",
    category: "Digital product",
    image: "/images/Azure.webp",
    shortDesc:
      "NFskills Institute’s Azure Fundamentals course provides practical, hands-on training in cloud computing, virtual networking, identity management, and core Azure services. Designed for beginners and professionals, this course builds a strong foundation for cloud careers and prepares you for Microsoft Azure certification.",
    fullDesc: [
      "NFskills Institute’s Azure Fundamentals course is designed to help learners gain real-world cloud expertise through immersive, hands-on training. This program covers all essential concepts of Microsoft Azure, including cloud architecture, virtual networks, identity and access management, compute and storage services, monitoring tools, and security fundamentals.",
      "With step-by-step guidance and industry-focused learning modules, students will understand how to deploy, configure, and manage Azure resources effectively. The course also emphasizes practical labs, enabling learners to build virtual machines, create resource groups, work with Azure Active Directory, and integrate cloud services for enterprise-level solutions.",
      "Whether you’re a beginner exploring cloud technology or a professional aiming for Azure certification, this course equips you with the skills needed for modern IT roles such as cloud administrator, cloud engineer, or Azure support specialist.",
    ],
  },
  {
    id: "cloud-computing",
    title: "Cloud Computing",
    price: "₹60,000.00",
    category: "Digital product",
    image: "/images/cloud-computing.webp",
    shortDesc:
      "Cloud computing is a modern technology model that enables on-demand access to computing resources such as servers, storage, databases, networking, software, and analytics over the internet.",
    fullDesc: [
      "Cloud computing is a modern technology model that enables on-demand access to computing resources such as servers, storage, databases, networking, software, and analytics over the internet. It allows businesses and individuals to run applications and manage data without the need for physical hardware, reducing operational costs and increasing flexibility.",
      "Cloud computing offers high scalability, reliability, and security, allowing organizations to quickly adjust resources based on demand. It supports various service models including Infrastructure as a Service (IaaS), Platform as a Service (PaaS), and Software as a Service (SaaS).",
    ],
  },
  {
    id: "cybersecurity",
    title: "CyberSecurity",
    price: "₹60,000.00",
    category: "Digital product",
    image: "/images/cybernf.webp",
    shortDesc:
      "NFskills Institute’s Cybersecurity course provides practical training in threat detection, network security, and risk management, equipping you with the skills needed to protect digital assets and build a successful career in today’s high-demand cybersecurity field.",
    fullDesc: [
      "NFskills Institute’s Cybersecurity course is designed to prepare learners for the challenges of protecting modern digital systems against evolving cyber threats. Through hands-on training and real-world scenarios, students gain expertise in threat detection techniques, network and endpoint security, vulnerability assessment, and risk management strategies.",
      "The course focuses on practical skills required to identify, prevent, and respond to cyberattacks while ensuring the confidentiality, integrity, and availability of digital assets. Learners also explore security best practices, incident response planning, and compliance fundamentals used by organizations worldwide.",
      "This program equips you with in-demand cybersecurity skills and prepares you for career opportunities such as Security Analyst, SOC Analyst, or Cybersecurity Support Specialist.",
    ],
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    price: "₹40,000.00",
    category: "Digital product",
    image: "/images/dm.webp",
    shortDesc:
      "NFskills Institute’s Digital Marketing course offers hands-on training in SEO, social media marketing, content creation, and analytics, equipping you with practical skills to promote brands effectively and build a successful career in digital marketing.",
    fullDesc: [
      "NFskills Institute’s Digital Marketing course is designed to provide learners with comprehensive, industry-relevant skills required to succeed in today’s competitive online marketplace. The program covers essential areas such as search engine optimization (SEO), social media marketing, content strategy, email marketing, paid advertising, and performance analytics.",
      "Through hands-on projects and real-world case studies, students learn how to create impactful digital campaigns, optimize online visibility, engage target audiences, and analyze data to improve marketing performance.",
      "Whether you’re a beginner or a professional looking to upskill, this course prepares you for roles such as Digital Marketing Executive, SEO Specialist, Social Media Manager, or Content Strategist.",
    ],
  },
  {
    id: "english-speaking",
    title: "English Speaking",
    price: "₹10,000.00",
    category: "Digital product",
    image: "/images/English.webp",
    shortDesc:
      "NFskills Institute’s English Speaking course improves fluency, pronunciation, and vocabulary, helping learners build confidence, enhance professional communication skills, and unlock new opportunities for personal and career growth.",
    fullDesc: [
      "NFskills Institute’s English Speaking course is designed to help learners communicate confidently and effectively in both professional and everyday situations. The program focuses on improving fluency, clear pronunciation, vocabulary expansion, and sentence structuring.",
      "Through interactive sessions, role-plays, group discussions, and practical speaking exercises, students gain the confidence to express their ideas clearly and professionally. The course also emphasizes workplace communication, presentation skills, and interview preparation.",
    ],
  },
  {
    id: "full-stack",
    title: "Full stack Developer",
    price: "₹60,000.00",
    category: "Digital product",
    image: "/images/Full-stack.webp",
    shortDesc:
      "Update this short description for Full Stack Development (currently copied from English Speaking).",
    fullDesc: [
      "Update this full description with your Full Stack Developer syllabus (frontend, backend, databases, and deployment).",
    ],
  },
  {
    id: "it-infra-pro",
    title: "IT INFRA PRO",
    price: "₹60,000.00",
    category: "Digital product",
    image: "/images/it infra.webp",
    shortDesc:
      "IT INFRA PRO by NFskills is the ultimate comprehensive training program designed to transform you into an elite IT Infrastructure Architect—covering hardware, networking, virtualization, AWS/Azure, and DevOps automation.",
    fullDesc: [
      "IT INFRA PRO by NFskills represents the gold standard in technical education, a sweeping and immersive deep dive into the discipline of IT Infrastructure. The journey begins at the physical foundation—server engineering, storage area networks, power, and cooling.",
      "From the hardware layer, IT INFRA PRO expands into switching, routing, traffic management, software-defined networking, load balancers, and deep Linux and Windows administration including kernel tuning, directory services, and virtualization.",
      "Finally, it bridges on-premise legacy systems to public clouds like AWS and Azure, Infrastructure as Code, automated containerization, security, and disaster recovery.",
    ],
  },
  {
    id: "linux",
    title: "Linux",
    price: "₹30,000.00",
    category: "Digital product",
    image: "/images/linux.webp",
    shortDesc:
      "Linux is an open-source operating system known for its reliability, security, and flexibility. It is the backbone of modern servers, cloud platforms, networking systems, and DevOps environments.",
    fullDesc: [
      "Linux is a powerful, open-source operating system widely recognized for its reliability, security, and adaptability across diverse computing environments. It serves as the core platform for servers, cloud infrastructure, networking systems, and enterprise-grade applications.",
      "Linux supports a wide range of distributions tailored for system administration, software development, DevOps, cybersecurity, and high-performance computing.",
    ],
  },
  {
    id: "programming",
    title: "Programming Language",
    price: "₹60,000.00",
    category: "Digital product",
    image: "/images/programming.webp",
    shortDesc:
      "NFskills Institute’s Programming Language course builds essential coding skills in popular languages such as Python, Java, and C++. Through hands-on practice, learners develop a strong foundation for a successful career in software development.",
    fullDesc: [
      "NFskills Institute’s Programming Language course is designed to equip learners with core programming skills required in today’s technology-driven world. The course covers Python, Java, and C++, enabling students to understand programming concepts, logic building, and problem-solving techniques.",
      "With a strong focus on hands-on learning, students work on practical exercises and real-world coding tasks that enhance their confidence and technical proficiency.",
    ],
  },
];

const Courses = () => {
  const [selectedCourse, setSelectedCourse] = useState(null);
  const navigate = useNavigate();

  const handleEnroll = (course) => {
    navigate("/login", { state: { selectedCourse: course } });
  };

  return (
    <section className="courses-section">
      <div className="courses-header">
        <h1>Our Courses</h1>
        <p>
          Explore industry-focused training programs at NFskills Institute to
          build your career.
        </p>
      </div>

      <div className="courses-grid">
        {coursesData.map((course) => (
          <div className="course-card" key={course.id}>
            <div className="course-image-wrapper">
              <img
                src={course.image}
                alt={course.title}
                className="course-image"
              />
              <span className="course-badge">{course.category}</span>
            </div>

            <div className="course-content">
              <div className="course-title-row">
                <h2>{course.title}</h2>
                <span className="course-price">{course.price}</span>
              </div>

              <p className="course-short-desc">{course.shortDesc}</p>

              <div className="course-actions">
                <button
                  className="btn-outline"
                  onClick={() => setSelectedCourse(course)}
                >
                  View Details
                </button>
                <button
                  className="btn-primary"
                  onClick={() => handleEnroll(course)}
                >
                  Enroll Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal for Full Description */}
      {selectedCourse && (
        <div
          className="modal-overlay"
          onClick={() => setSelectedCourse(null)}
        >
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button
              className="modal-close"
              onClick={() => setSelectedCourse(null)}
            >
              ×
            </button>
            <img
              src={selectedCourse.image}
              alt={selectedCourse.title}
              className="modal-image"
            />
            <div className="modal-body">
              <div className="modal-header-row">
                <h2>{selectedCourse.title}</h2>
                <span className="course-price">{selectedCourse.price}</span>
              </div>
              <p className="modal-category">
                Category: {selectedCourse.category} | Reviews (0)
              </p>
              <h3>Description</h3>
              {selectedCourse.fullDesc.map((paragraph, index) => (
                <p key={index} className="modal-text">
                  {paragraph}
                </p>
              ))}
              <button
                className="btn-primary modal-enroll-btn"
                onClick={() => handleEnroll(selectedCourse)}
              >
                Enroll Now
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Courses;