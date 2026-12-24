
import React, { useEffect, useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";

import {
  FaTachometerAlt,
  FaBookOpen,
  FaUsers,
  FaClipboardList,
  FaSignOutAlt,
  FaUserGraduate,
} from "react-icons/fa";

import "./AdminLayout.css";

const AdminLayout = () => {
  const navigate = useNavigate();
  const [admin, setAdmin] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("nfskills_admin_token");
    const savedAdmin = localStorage.getItem("nfskills_admin");

    if (!token) {
      navigate("/admin-login", { replace: true });
      return;
    }

    if (savedAdmin) {
      try {
        setAdmin(JSON.parse(savedAdmin));
      } catch {
        setAdmin({ email: "admin@nfskills.in", role: "admin" });
      }
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("nfskills_admin_token");
    localStorage.removeItem("nfskills_admin");

    navigate("/admin-login", { replace: true });
  };

  return (
    <div className="admin-layout">

      {/* Sidebar */}
      <aside className="admin-sidebar">

        <div className="admin-sidebar-brand">
          <span className="admin-sidebar-tag">NFskills LMS</span>
          <h2>Admin Panel</h2>
        </div>

        <nav className="admin-nav">

          <NavLink
            to="/admin/dashboard"
            className={({ isActive }) =>
              isActive ? "admin-nav-link active" : "admin-nav-link"
            }
          >
            <FaTachometerAlt /> Dashboard
          </NavLink>

          <NavLink
            to="/admin/courses"
            className={({ isActive }) =>
              isActive ? "admin-nav-link active" : "admin-nav-link"
            }
          >
            <FaBookOpen /> Courses
          </NavLink>

          <NavLink
            to="/admin/batches"
            className={({ isActive }) =>
              isActive ? "admin-nav-link active" : "admin-nav-link"
            }
          >
            <FaClipboardList /> Batches
          </NavLink>

          <NavLink
            to="/admin/enrollments"
            className={({ isActive }) =>
              isActive ? "admin-nav-link active" : "admin-nav-link"
            }
          >
            <FaUsers /> Enrollments
          </NavLink>

          {/* Manage Students */}
          <NavLink
            to="/admin/students"
            className={({ isActive }) =>
              isActive ? "admin-nav-link active" : "admin-nav-link"
            }
          >
            <FaUserGraduate /> Manage Students
          </NavLink>

        </nav>

        <button
          type="button"
          className="admin-sidebar-logout"
          onClick={handleLogout}
        >
          <FaSignOutAlt /> Logout
        </button>

      </aside>

      {/* Main Area */}
      <div className="admin-main-area">

        <header className="admin-topbar">
          <div>
            <h1 className="admin-topbar-title">
              NFskills Admin Console
            </h1>

            <small className="admin-topbar-user">
              {admin?.email || "admin@nfskills.in"} (
              {admin?.role || "admin"})
            </small>
          </div>
        </header>

        <main className="admin-content">
          <Outlet />
        </main>

      </div>
    </div>
  );
};

export default AdminLayout;
