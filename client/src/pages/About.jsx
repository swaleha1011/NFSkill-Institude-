import React from 'react';
import './About.css';

const MISSION_COPY =
  'Our mission is to provide high-quality, practical education that bridges the gap between theory and real-world application. Whether you’re looking to develop expertise in any courses, NFskills offers a comprehensive range of courses designed to meet the demands of the modern workplace.';

const PILLARS = [
  {
    id: 'instructors',
    tag: '01 · Mentorship',
    heading: 'Skilled Instructors',
    image: '/images/skilled-inst.jpg',
    alt: 'NFskills instructor guiding students',
    paragraphs: [
      'At NFskills, our instructors are experienced industry professionals who bring real-world knowledge into every session. We focus on practical, skill-driven learning that helps students understand concepts clearly and apply them with confidence.',
      'Our trainers guide you step-by-step, ensuring you gain hands-on experience, industry insights, and the technical expertise needed to excel in today’s competitive IT field.',
    ],
    highlights: ['Step-by-step trainer guidance', 'Industry insights', 'Practical, skill-driven sessions'],
  },
  {
    id: 'certificate',
    tag: '02 · Credential',
    heading: 'Certificate',
    image: '/images/certificate.webp',
    alt: 'NFskills recognized IT certificate',
    paragraphs: [
      'At NFskills, every learner receives a recognized certificate that showcases their practical IT capabilities. Our certifications are designed to validate your technical expertise and help you stand out in today’s competitive job market.',
      'Each program includes hands-on training, real-world application, and skill assessments to ensure you gain industry-ready knowledge. With an NFskills certificate, you demonstrate your commitment to learning and your readiness for future opportunities.',
    ],
    highlights: ['Recognized IT certification', 'Skill assessments included', 'Job-market validation'],
  },
  {
    id: 'flexible',
    tag: '03 · Formats',
    heading: 'Flexible Learning Options',
    image: '/images/flexible learning option.webp',
    alt: 'Students learning online and in classroom',
    paragraphs: [
      'At NFskills, we understand that every learner is different. That’s why we offer flexible learning options designed to fit your schedule, pace, and goals. Whether you prefer classroom sessions, online training, or blended learning, we ensure a smooth and effective learning experience.',
      'Our programs allow you to learn anytime, anywhere—without compromising on quality. With structured modules, practical exercises, and expert support, you can grow your IT skills in the way that works best for you.',
    ],
    highlights: ['Classroom sessions', 'Online training', 'Blended learning'],
  },
  {
    id: 'hands-on',
    tag: '04 · Practice',
    heading: 'Hands-On Training',
    image: '/images/hand on training.avif',
    alt: 'Hands-on computer lab training at NFskills',
    paragraphs: [
      'At NFskills, we believe the best way to learn is by doing. That’s why our training programs focus heavily on hands-on practice, real-world projects, and interactive learning experiences.',
      'Our programs allow you to learn anytime, anywhere—without compromising on quality. With structured modules, practical exercises, and expert support, you can grow your IT skills in the way that works best for you.',
    ],
    highlights: ['Real-world projects', 'Interactive learning', 'Structured practical modules'],
  },
  {
    id: 'career',
    tag: '05 · Outcomes',
    heading: 'Career Support',
    image: '/images/resume.jpg',
    alt: 'Career guidance and interview preparation',
    paragraphs: [
      'At NFskills, we don’t just teach you — we prepare you for real career success. Our dedicated career support team helps you build the confidence and skills needed to enter the IT industry with ease.',
      'From resume building and interview preparation to portfolio development and career guidance, we support you at every step of your journey. We also provide insights into industry trends and connect you with opportunities that match your skills and goals.',
    ],
    highlights: ['Resume building & interview prep', 'Portfolio development', 'Opportunity connections'],
  },
  {
    id: 'material',
    tag: '06 · Resources',
    heading: 'Latest Study Material',
    image: '/images/study material.webp',
    alt: 'Updated IT study guides and course materials',
    paragraphs: [
      'At NFskills, we ensure that every learner has access to the most updated and industry-relevant study materials. Our resources are carefully curated to match current IT trends, technologies, and real-world requirements.',
      'From beginner-friendly notes to advanced technical guides, each module includes clear explanations, practical examples, and hands-on exercises. This helps students learn faster, understand concepts better, and stay prepared for modern IT challenges.',
    ],
    highlights: ['Beginner notes to advanced guides', 'Practical examples & exercises', 'Aligned with current IT trends'],
  },
];

const About = () => {
  return (
    <main className="about-page">
      {/* 1. Full-Width Top Banner */}
      <section className="about-banner">
        <div className="about-banner-overlay">
          <div className="about-container about-banner-content">
            <p className="about-eyebrow">About Us</p>
            <h1>
              Welcome to <span>NFskills</span>
            </h1>
            <p className="about-banner-subtitle">
              Practical IT &amp; technology training built to bridge the gap between
              classroom theory and real-world career success.
            </p>
            <div className="about-banner-actions">
              <a href="/courses" className="about-btn-primary">
                Browse Courses
              </a>
              <a href="#intro" className="about-btn-ghost">
                Learn More
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Welcome & Mission Intro (Text Left, Image Right) */}
      <section id="intro" className="about-intro">
        <div className="about-container about-intro-grid">
          <div className="about-intro-text">
            <p className="about-eyebrow">Who We Are</p>
            <h2>Empowering Learners with Practical IT Skills</h2>
            <p>
              At NFskills, we believe that the right education can transform lives. As a
              trusted name in IT and technology training, we specialize in delivering
              high-quality, practical courses that bridge the gap between theoretical
              knowledge and real-world applications.
            </p>
            <div className="about-mission-box">
              <strong>Our Mission:</strong> {MISSION_COPY}
            </div>
          </div>

          <div className="about-intro-media">
            <img
              src="/images/about-us-information.avif"
              alt="NFskills Institute classroom and students"
              className="about-intro-img"
            />
          </div>
        </div>
      </section>

      {/* 3. Alternating Image Left / Right Pillars */}
      <section id="pillars" className="about-pillars">
        <div className="about-container">
          <div className="about-section-head">
            <p className="about-eyebrow">What Sets Us Apart</p>
            <h2>Built Around Practical IT Mastery</h2>
          </div>

          <div className="about-rows">
            {PILLARS.map((pillar, index) => {
              const isReversed = index % 2 === 1;
              return (
                <article
                  key={pillar.id}
                  className={`about-row ${isReversed ? 'is-reversed' : ''}`}
                >
                  <div className="about-row-text">
                    <span className="about-row-tag">{pillar.tag}</span>
                    <h3>{pillar.heading}</h3>
                    {pillar.paragraphs.map((text, idx) => (
                      <p key={idx}>{text}</p>
                    ))}
                    <div className="about-chip-row">
                      {pillar.highlights.map((chip) => (
                        <span key={chip} className="about-chip">
                          {chip}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="about-row-media">
                    <img src={pillar.image} alt={pillar.alt} className="about-row-img" />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;