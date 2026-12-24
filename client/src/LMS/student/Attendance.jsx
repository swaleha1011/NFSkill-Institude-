import { useState } from "react";
import {
  studentCourses,
  initialAttendanceRecords,
} from "./lmsData";
import "./Attendance.css";

function Attendance() {
  const [selectedCourse, setSelectedCourse] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const courseFiltered =
    selectedCourse === "All"
      ? initialAttendanceRecords
      : initialAttendanceRecords.filter((r) => r.courseId === selectedCourse);

  const totalClasses = courseFiltered.length;
  const presentCount = courseFiltered.filter((r) => r.status === "Present").length;
  const percentage = totalClasses ? Math.round((presentCount / totalClasses) * 100) : 0;

  const visibleRecords =
    statusFilter === "All"
      ? courseFiltered
      : courseFiltered.filter((r) => r.status === statusFilter);

  return (
    <div className="attendance-page">
      <div className="attendance-header">
        <div>
          <h2>Attendance</h2>
          <p>Sirf apne enrolled courses ki attendance dekho.</p>
        </div>
        <div className="attendance-badge">
          {selectedCourse === "All" ? "Overall" : "Course"}: <strong>{percentage}%</strong> (
          {presentCount}/{totalClasses})
        </div>
      </div>

      <div className="attendance-filters">
        <select
          value={selectedCourse}
          onChange={(e) => setSelectedCourse(e.target.value)}
          className="attendance-select"
        >
          <option value="All">All My Courses</option>
          {studentCourses.map((course) => (
            <option key={course.id} value={course.id}>
              {course.title}
            </option>
          ))}
        </select>

        {["All", "Present", "Absent"].map((tab) => (
          <button
            key={tab}
            type="button"
            className={`attendance-filter-btn ${statusFilter === tab ? "active" : ""}`}
            onClick={() => setStatusFilter(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="attendance-table-card">
        <table className="attendance-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Course</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {visibleRecords.length === 0 ? (
              <tr>
                <td colSpan="3">Is filter ke liye koi attendance record nahi hai.</td>
              </tr>
            ) : (
              visibleRecords.map((row) => (
                <tr key={row.id}>
                  <td>{row.date}</td>
                  <td>{row.course}</td>
                  <td>
                    <span
                      className={`attendance-status ${
                        row.status === "Present" ? "present" : "absent"
                      }`}
                    >
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Attendance;