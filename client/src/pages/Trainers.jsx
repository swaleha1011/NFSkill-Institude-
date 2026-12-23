import { Link } from "react-router-dom";
import "./Trainers.css";

function Trainers() {
  const trainers = [
    {
      id: 1,
      name: "Trainer Name 01",
      role: "Full Stack Development Trainer",
      expertise: ["HTML", "CSS", "JavaScript", "React"],
      initial: "T1",
    },
    {
      id: 2,
      name: "Trainer Name 02",
      role: "Data Analytics Trainer",
      expertise: ["Excel", "SQL", "Python", "Power BI"],
      initial: "T2",
    },
    {
      id: 3,
      name: "Trainer Name 03",
      role: "Cloud Computing Trainer",
      expertise: ["AWS", "Cloud Computing", "Networking"],
      initial: "T3",
    },
  ];

  const trainingFocus = [
    {
      icon: "💻",
      title: "Practical Learning",
      description:
        "Understand technical concepts through practical exercises and hands-on learning.",
    },
    {
      icon: "📁",
      title: "Project-Based Learning",
      description:
        "Develop problem-solving skills by applying knowledge to practical projects.",
    },
    {
      icon: "🎯",
      title: "Guided Learning",
      description:
        "Build confidence through structured learning and step-by-step guidance.",
    },
  ];

  const technologies = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Node.js",
    "Python",
    "SQL",
    "Excel",
    "Power BI",
    "AWS",
  ];

  return (
    <div className="trainers-page">
      {/* 1. Hero Section */}
      <section className="trainers-hero">
        <div className="trainers-hero-content">
          <nav className="trainers-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="separator">/</span>
            <span className="current">Trainers</span>
          </nav>

          <span className="trainers-tag">NF SKILLS INSTITUTE</span>

          <h1>Meet Our Trainers</h1>

          <h2>Building Skills Through Practical Learning</h2>

          <p>
            Learn, practice and develop your technical skills with NFSkills
            Institute.
          </p>

          <Link to="/courses" className="trainers-btn">
            Explore Our Courses
          </Link>
        </div>
      </section>

      {/* 2. Training Approach */}
      <section className="training-approach">
        <div className="trainers-section-heading">
          <span>WHO WE ARE</span>
          <h2>Our Training Approach</h2>
          <p>
            At NFSkills Institute, we believe that effective learning goes beyond
            theoretical knowledge. Our approach focuses on building technical
            understanding through structured learning, practical exercises and
            skill development.
          </p>
        </div>
      </section>

      {/* Trainer Profiles */}
      <section className="trainer-profiles">
        <div className="trainers-section-heading">
          <span>OUR TEAM</span>
          <h2>Meet Our Training Team</h2>
          <p>
            Get to know the training roles associated with our technical learning
            areas.
          </p>
        </div>

        <div className="trainer-cards">
          {trainers.map((trainer) => (
            <div className="trainer-card" key={trainer.id}>
              <div className="trainer-avatar">
                <span>{trainer.initial}</span>
              </div>

              <div className="trainer-info">
                <h3>{trainer.name}</h3>

                <h4>{trainer.role}</h4>

                <p className="trainer-experience">Experience: To be updated</p>

                <div className="trainer-skills">
                  {trainer.expertise.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="trainer-note">
          Note: Trainer names, profiles and experience are temporary placeholders
          and will be updated with verified institute information.
        </p>
      </section>

      {/* 3. Training Focus */}
      <section className="training-focus">
        <div className="trainers-section-heading">
          <span>HOW WE LEARN</span>
          <h2>Our Training Focus</h2>
          <p>
            Our learning approach emphasizes understanding, practice and
            continuous skill development.
          </p>
        </div>

        <div className="focus-cards">
          {trainingFocus.map((item, index) => (
            <div className="focus-card" key={index}>
              <div className="focus-icon">{item.icon}</div>

              <h3>{item.title}</h3>

              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Technologies */}
      <section className="technologies-section">
        <div className="trainers-section-heading">
          <span>TECHNICAL SKILLS</span>
          <h2>Technologies We Cover</h2>
          <p>
            Explore technologies and tools included in our technical learning
            programs.
          </p>
        </div>

        <div className="technology-list">
          {technologies.map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>
      </section>

      {/* 5. Explore Courses */}
      <section className="trainers-cta">
        <h2>Ready to Build Your Skills?</h2>

        <p>
          Explore our courses and take the next step towards developing your
          technical knowledge.
        </p>

        <Link to="/courses" className="trainers-btn">
          Explore Our Courses →
        </Link>
      </section>
    </div>
  );
}

export default Trainers;