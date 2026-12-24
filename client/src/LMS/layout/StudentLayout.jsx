import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import "./StudentLayout.css";

const navItems = [
  { label: "Dashboard", path: "/student/dashboard", icon: "🏠" },
  { label: "My Courses", path: "/student/courses", icon: "📚" },
  { label: "Video Lectures", path: "/student/video-lectures", icon: "🎥" },
  { label: "Attendance", path: "/student/attendance", icon: "📅" },
  { label: "Assignments", path: "/student/assignments", icon: "📝" },
  { label: "My Profile", path: "/student/profile", icon: "👤" },
];

const breadcrumbMap = {
  "/student": "Dashboard",
  "/student/dashboard": "Dashboard",
  "/student/courses": "My Courses",
  "/student/video-lectures": "Video Lectures",
  "/student/attendance": "Attendance",
  "/student/assignments": "Assignments",
  "/student/profile": "My Profile",
};

function StudentLayout() {
  const location = useLocation();
  const navigate = useNavigate();

  const savedProfile = JSON.parse(
    localStorage.getItem("nfskills_student_profile") || "null"
  );
  const studentName =
    localStorage.getItem("nfskills_student") ||
    savedProfile?.fullName ||
    "Student";

  const currentBreadcrumb = breadcrumbMap[location.pathname] || "Dashboard";

  const handleLogout = (e) => {
    e.preventDefault();
    localStorage.removeItem("nfskills_student");
    localStorage.removeItem("nfskills_token");
    navigate("/login", { replace: true });
  };

  return (
    <div className="student-layout">
      <aside className="student-sidebar">
        <div className="student-logo">
          <h2>NFSkills</h2>
          <p>Student Portal</p>
        </div>

        <nav className="student-menu">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                isActive ? "student-menu-link active" : "student-menu-link"
              }
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <a href="/login" className="student-logout" onClick={handleLogout}>
          <span>🚪</span>
          <span>Logout</span>
        </a>
      </aside>

      <div className="student-main">
        <header className="student-topbar">
          <h3>Student Portal</h3>
          <span>Welcome, {studentName} 👋</span>
        </header>

        <section className="student-content">
          <div className="student-breadcrumb">
            Home / Student Portal / <span>{currentBreadcrumb}</span>
          </div>
          <Outlet />
        </section>
      </div>
    </div>
  );
}

export default StudentLayout;