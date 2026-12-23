
import "./StudentDashboard.css";

function StudentDashboard() {
  return (
    <div className="student-dashboard">

      <div className="dashboard-welcome">
        <div>
          <h1>Welcome to NFSkills Institute! 👋</h1>
          <p>Continue your learning journey and achieve your goals.</p>
        </div>
        <div className="welcome-icon">🎓</div>
      </div>

      <div className="dashboard-stats">

        <div className="dashboard-card">
          <span>📚</span>
          <h3>My Courses</h3>
          <h2>0</h2>
          <p>Enrolled Courses</p>
        </div>

        <div className="dashboard-card">
          <span>🎥</span>
          <h3>Video Lectures</h3>
          <h2>0</h2>
          <p>Available Lectures</p>
        </div>

        <div className="dashboard-card">
          <span>📅</span>
          <h3>Attendance</h3>
          <h2>0%</h2>
          <p>Overall Attendance</p>
        </div>

        <div className="dashboard-card">
          <span>📝</span>
          <h3>Assignments</h3>
          <h2>0</h2>
          <p>Pending Assignments</p>
        </div>

      </div>

      <div className="dashboard-section">
        <h2>My Learning</h2>
        <p>Your enrolled courses and learning progress will appear here.</p>

        <div className="empty-learning">
          <span>📖</span>
          <p>No courses enrolled yet.</p>
        </div>
      </div>

      <div className="dashboard-section">
        <h2>Recent Announcements</h2>

        <div className="announcement">
          <span>📢</span>
          <p>No new announcements at the moment.</p>
        </div>
      </div>

    </div>
  );
}

export default StudentDashboard;
