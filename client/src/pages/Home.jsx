import "./Home.css";
function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-content">
          <span className="hero-tag">
            YOUR FUTURE STARTS HERE
          </span>

          <h1>
            Learn Today.
            <br />
            <span>Lead Tomorrow.</span>
          </h1>

          <p>
            Welcome to NF Skills Institute. Build your knowledge,
            develop practical skills and prepare yourself for
            exciting career opportunities.
          </p>

          <div className="hero-buttons">
            <a href="/courses" className="primary-btn">
              Explore Courses →
            </a>

            <a href="/about" className="secondary-btn">
              Discover More
            </a>
          </div>

          <div className="hero-features">
            <span>✓ Practical Learning</span>
            <span>✓ Career Development</span>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
            alt="Students learning together"
          />

          <div className="image-label">
            <span>Learn • Grow • Succeed</span>
            <strong>Shape Your Future</strong>
          </div>
        </div>
      </section>

      {/* About Introduction */}
      <section className="about-section" id="about">
        <div className="about-heading">
          <span>WHO WE ARE</span>
          <h2>
            About <span>NFskills</span>
          </h2>
          <p>
            Quality Education. Practical Skills. Better Opportunities.
          </p>
        </div>

        <div className="about-content">
          <div className="about-description">
            <h3>Our Mission</h3>

            <p>
              Our mission is to provide high-quality, practical
              education that bridges the gap between theory
              and real-world application.
            </p>

            <p>
              Whether you're looking to develop expertise in
              any course, NFskills offers a comprehensive
              range of courses designed to meet the demands
              of the modern workplace.
            </p>
          </div>

          <div className="about-image">
            <img
              src="https://images.unsplash.com/photo-1521737711867-e3b97375f902"
              alt="Students working and learning together"
            />
          </div>
        </div>

        <div className="about-features">
          <div className="feature-card">
            <span>👨‍🏫</span>
            <h3>Skilled Instructors</h3>
            <p>Learn with guidance from skilled instructors.</p>
          </div>

          <div className="feature-card">
            <span>🏅</span>
            <h3>Certification</h3>
            <p>Get certificates after completing your courses.</p>
          </div>

          <div className="feature-card">
            <span>🕒</span>
            <h3>Flexible Learning</h3>
            <p>Learning options designed around your needs.</p>
          </div>

          <div className="feature-card">
            <span>💻</span>
            <h3>Hands-On Training</h3>
            <p>Develop practical skills through training.</p>
          </div>

          <div className="feature-card">
            <span>🚀</span>
            <h3>Career Support</h3>
            <p>Get support as you prepare for your career.</p>
          </div>

          <div className="feature-card">
            <span>📚</span>
            <h3>Latest Study Material</h3>
            <p>Access updated learning resources.</p>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
