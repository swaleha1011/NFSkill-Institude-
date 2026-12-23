import "./MyCourses.css";

const coursesData = [
  {
    id: 1,
    title: "Full Stack Development",
    category: "Web Development",
    description: "Learn HTML, CSS, JavaScript, React, Node.js and MongoDB.",
    image: "/images/Full-stack.webp",
    progress: 35,
    duration: "6 Months",
    lessons: 45,
  },
  {
    id: 2,
    title: "AWS Cloud Computing",
    category: "Cloud Computing",
    description: "Understand cloud computing, IAM, EC2, S3, and essential AWS services.",
    image: "/images/aws.webp",
    progress: 60,
    duration: "3 Months",
    lessons: 30,
  },
  {
    id: 3,
    title: "Microsoft Azure Cloud",
    category: "Cloud Computing",
    description: "Build hands-on skills in Azure virtual networks, storage, identity, and deployments.",
    image: "/images/Azure.webp",
    progress: 0,
    duration: "3 Months",
    lessons: 28,
  },
  {
    id: 4,
    title: "Cybersecurity Fundamentals",
    category: "Security",
    description: "Cover threat analysis, network defense, access controls, and certification prep.",
    image: "/images/cybernf.webp",
    progress: 0,
    duration: "4 Months",
    lessons: 36,
  },
];

function MyCourses() {
  return (
    <div className="my-courses">
      <div className="courses-heading">
        <div>
          <h1>My Courses 📚</h1>
          <p>Explore your enrolled NF Skills Institute courses and continue learning.</p>
        </div>
        <div className="total-courses">
          <span>{coursesData.length}</span>
          <p>Enrolled Courses</p>
        </div>
      </div>

      <div className="courses-summary">
        <div className="summary-card">
          <span>📚</span>
          <div>
            <h3>{coursesData.length}</h3>
            <p>Total Courses</p>
          </div>
        </div>

        <div className="summary-card">
          <span>🎯</span>
          <div>
            <h3>{coursesData.filter((c) => c.progress > 0 && c.progress < 100).length}</h3>
            <p>In Progress</p>
          </div>
        </div>

        <div className="summary-card">
          <span>🏆</span>
          <div>
            <h3>{coursesData.filter((c) => c.progress === 100).length}</h3>
            <p>Completed</p>
          </div>
        </div>
      </div>

      <div className="enrolled-heading">
        <h2>Enrolled Courses</h2>
        <p>Continue where you left off.</p>
      </div>

      <div className="course-grid">
        {coursesData.map((course) => (
          <div className="my-course-card" key={course.id}>
            <div className="my-course-image">
              <img
                src={course.image}
                alt={course.title}
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
              <span>{course.category}</span>
            </div>

            <div className="my-course-content">
              <h3>{course.title}</h3>

              <p className="course-description">{course.description}</p>

              <div className="course-meta">
                <span>🕒 {course.duration}</span>
                <span>🎥 {course.lessons} Lessons</span>
              </div>

              <div className="course-progress-heading">
                <span>Course Progress</span>
                <strong>{course.progress}%</strong>
              </div>

              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: `${course.progress}%` }}
                ></div>
              </div>

              <button
                className="start-learning-btn"
                onClick={() => alert(`Opening ${course.title}`)}
              >
                {course.progress === 0
                  ? "Start Learning"
                  : course.progress === 100
                  ? "Completed"
                  : "Continue Learning"}
                →
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MyCourses;