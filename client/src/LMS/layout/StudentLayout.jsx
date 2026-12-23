import { NavLink, Outlet, useLocation } from "react-router-dom";
import "./StudentLayout.css";

function StudentLayout() {
    const location = useLocation();

    const menuItems = [
        { name: "Dashboard", path: "/student/dashboard", icon: "🏠" },
        { name: "My Courses", path: "/student/courses", icon: "📚" },
        { name: "Video Lectures", path: "/student/video-lectures", icon: "🎥" },
        { name: "Attendance", path: "/student/attendance", icon: "📅" },
        { name: "Assignments", path: "/student/assignments", icon: "📝" },
        { name: "My Profile", path: "/student/profile", icon: "👤" },
    ];

    const currentPage = menuItems.find(
        (item) => location.pathname === item.path || location.pathname.startsWith(`${item.path}/`)
    );

    const pageName = currentPage ? currentPage.name : "Dashboard";

    return (
        <div className="student-layout">
            <aside className="student-sidebar">

                <div className="student-logo">
                    <h2>NFSkills</h2>
                    <p>Student Portal</p>
                </div>

                <nav className="student-menu">
                    {menuItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) =>
                                isActive
                                    ? "student-menu-link active"
                                    : "student-menu-link"
                            }
                        >
                            <span>{item.icon}</span>
                            {item.name}
                        </NavLink>
                    ))}
                </nav>

                <NavLink to="/login" className="student-logout">
                    🚪 Logout
                </NavLink>

            </aside>

            <main className="student-main">

                <header className="student-topbar">
                    <h3>Student Portal</h3>
                    <span>Welcome, Student 👋</span>
                </header>

                <section className="student-content">

                    <div className="student-breadcrumb">
                        Home / Student Portal / <span>{pageName}</span>
                    </div>

                    <Outlet />

                </section>
            </main>
        </div>
    );
}

export default StudentLayout;