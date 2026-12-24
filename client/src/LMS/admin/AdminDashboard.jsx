import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AdminDashboard.css";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [admin, setAdmin] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("nfskills_admin_token");
    const savedAdmin = localStorage.getItem("nfskills_admin");

    if (!token) {
      navigate("/admin-login");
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
    navigate("/admin-login");
  };

  return (
    <div className="admin-dashboard-page">
      <div className="admin-dashboard-wrapper">
        {/* Header */}
        <header className="admin-dashboard-header">
          <div>
            <span className="admin-dashboard-badge">NFskills Console</span>
            <h1 className="admin-dashboard-title">Admin Dashboard</h1>
            <p className="admin-dashboard-meta">
              Logged in as: <strong>{admin?.email || "admin@nfskills.in"}</strong>{" "}
              ({admin?.role || "admin"})
            </p>
          </div>

          <button
            type="button"
            className="admin-logout-btn"
            onClick={handleLogout}
          >
            Logout
          </button>
        </header>

        {/* Summary Cards */}
        <section className="admin-stats-grid">
          <div className="admin-stat-card navy-accent">
            <span className="admin-stat-label">Courses</span>
            <h2 className="admin-stat-value">Manage</h2>
            <p className="admin-stat-desc">Add, edit, ya syllabus update karein.</p>
          </div>

          <div className="admin-stat-card orange-accent">
            <span className="admin-stat-label">Batches</span>
            <h2 className="admin-stat-value">Schedule</h2>
            <p className="admin-stat-desc">Timings, instructors aur batches dekhein.</p>
          </div>

          <div className="admin-stat-card slate-accent">
            <span className="admin-stat-label">Enrollments</span>
            <h2 className="admin-stat-value">Review</h2>
            <p className="admin-stat-desc">Student admissions aur fee status check karein.</p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default AdminDashboard;