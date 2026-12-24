import { useState } from "react";
import {
  studentCourses,
  initialAssignmentRecords,
} from "./lmsData";
import "./Assignments.css";

function Assignments() {
  const [assignments, setAssignments] = useState(initialAssignmentRecords);
  const [selectedCourse, setSelectedCourse] = useState("All");
  const [activeId, setActiveId] = useState(null);
  const [linkInput, setLinkInput] = useState("");

  const visibleAssignments =
    selectedCourse === "All"
      ? assignments
      : assignments.filter((item) => item.courseId === selectedCourse);

  const handleSubmit = (e, id) => {
    e.preventDefault();
    if (!linkInput.trim()) return;

    setAssignments((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, status: "Submitted", submissionLink: linkInput.trim() }
          : item
      )
    );
    setLinkInput("");
    setActiveId(null);
  };

  return (
    <div className="assignments-page">
      <div className="assignments-header">
        <div>
          <h2>Assignments</h2>
          <p>Apne enrolled courses ke assignments dekho aur submit karo.</p>
        </div>

        <select
          value={selectedCourse}
          onChange={(e) => setSelectedCourse(e.target.value)}
          className="assignments-select"
        >
          <option value="All">All My Courses</option>
          {studentCourses.map((course) => (
            <option key={course.id} value={course.id}>
              {course.title}
            </option>
          ))}
        </select>
      </div>

      <div className="assignments-list">
        {visibleAssignments.length === 0 ? (
          <div className="assignment-card">
            <p className="assignment-meta">Is course ke liye abhi koi assignment nahi hai.</p>
          </div>
        ) : (
          visibleAssignments.map((item) => (
            <div className="assignment-card" key={item.id}>
              <div className="assignment-top">
                <div>
                  <h3>{item.title}</h3>
                  <p className="assignment-meta">
                    {item.course} • Due: <strong>{item.dueDate}</strong>
                  </p>
                </div>
                <span
                  className={`assignment-status ${
                    item.status === "Submitted" ? "submitted" : "pending"
                  }`}
                >
                  {item.status}
                </span>
              </div>

              {item.submissionLink && (
                <p className="assignment-link">
                  Submitted: <span>{item.submissionLink}</span>
                </p>
              )}

              <div className="assignment-actions">
                <button
                  type="button"
                  className="assignment-submit-btn"
                  onClick={() => {
                    setActiveId(activeId === item.id ? null : item.id);
                    setLinkInput(item.submissionLink || "");
                  }}
                >
                  {item.status === "Submitted" ? "Update Submission" : "Submit Assignment"}
                </button>
              </div>

              {activeId === item.id && (
                <form
                  className="assignment-form"
                  onSubmit={(e) => handleSubmit(e, item.id)}
                >
                  <input
                    type="url"
                    required
                    placeholder="GitHub / Drive link paste karein..."
                    value={linkInput}
                    onChange={(e) => setLinkInput(e.target.value)}
                  />
                  <button type="submit" className="assignment-save-btn">
                    Save
                  </button>
                </form>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Assignments;