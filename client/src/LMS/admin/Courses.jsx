import React, { useState } from "react";
import "./Courses.css";

const INITIAL_COURSES = [
  { id: 1, code: "AWS-01", course: "AWS", fees: "₹60,000" },
  { id: 2, code: "AZ-02", course: "Azure", fees: "₹60,000" },
  { id: 3, code: "CC-03", course: "Cloud Computing", fees: "₹60,000" },
  { id: 4, code: "CS-04", course: "Cybersecurity", fees: "₹60,000" },
  { id: 5, code: "DM-05", course: "Digital Marketing", fees: "₹40,000" },
  { id: 6, code: "ES-06", course: "English Speaking", fees: "₹10,000" },
  { id: 7, code: "FSD-07", course: "Full Stack Developer", fees: "₹60,000" },
  { id: 8, code: "ITI-08", course: "IT Infra Pro", fees: "₹60,000" },
  { id: 9, code: "LNX-09", course: "Linux", fees: "₹30,000" },
  { id: 10, code: "PL-10", course: "Programming Language", fees: "₹60,000" },
];

const COURSE_FEES_MAP = INITIAL_COURSES.reduce((acc, item) => {
  acc[item.course] = item.fees;
  return acc;
}, {});

const Courses = () => {
  const [courses, setCourses] = useState(INITIAL_COURSES);
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    code: "",
    course: INITIAL_COURSES[0].course,
    fees: INITIAL_COURSES[0].fees,
  });
  const [notice, setNotice] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "course") {
      setFormData((prev) => ({
        ...prev,
        course: value,
        fees: COURSE_FEES_MAP[value] || prev.fees,
      }));
      return;
    }
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const resetForm = () => {
    setEditingId(null);
    setFormData({
      code: "",
      course: INITIAL_COURSES[0].course,
      fees: INITIAL_COURSES[0].fees,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.code.trim() || !formData.course.trim() || !formData.fees.trim()) {
      setNotice("Please enter course code, course name, and fees.");
      return;
    }

    const payload = {
      code: formData.code.trim(),
      course: formData.course.trim(),
      fees: formData.fees.trim(),
    };

    if (editingId !== null) {
      setCourses((prev) =>
        prev.map((item) => (item.id === editingId ? { ...item, ...payload } : item))
      );
      setNotice("Course updated.");
    } else {
      setCourses((prev) => [{ id: Date.now(), ...payload }, ...prev]);
      setNotice("Course saved.");
    }
    resetForm();
  };

  const handleEdit = (item) => {
    setEditingId(item.id);
    setFormData({
      code: item.code,
      course: item.course,
      fees: item.fees,
    });
    setNotice("");
  };

  const handleDelete = (id) => {
    setCourses((prev) => prev.filter((item) => item.id !== id));
    if (editingId === id) resetForm();
    setNotice("Course deleted.");
  };

  const filteredCourses = courses.filter((item) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      item.code.toLowerCase().includes(q) ||
      item.course.toLowerCase().includes(q) ||
      item.fees.toLowerCase().includes(q)
    );
  });

  return (
    <div className="admin-module">
      <div className="admin-module-head">
        <div>
          <span className="admin-module-kicker">NFskills Curriculum</span>
          <h2>Courses Management</h2>
        </div>
        <input
          type="text"
          className="admin-search-input"
          placeholder="Search code, course, or fees..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {notice && <div className="admin-module-notice">{notice}</div>}

      <form className="courses-simple-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="code"
          placeholder="Code (e.g. AWS-01)"
          value={formData.code}
          onChange={handleChange}
        />
        <select name="course" value={formData.course} onChange={handleChange}>
          {INITIAL_COURSES.map((item) => (
            <option key={item.course} value={item.course}>
              {item.course}
            </option>
          ))}
        </select>
        <input
          type="text"
          name="fees"
          placeholder="Fees (e.g. ₹60,000)"
          value={formData.fees}
          onChange={handleChange}
        />
        <button type="submit" className="admin-primary-btn">
          {editingId !== null ? "Update" : "Save Course"}
        </button>
        {editingId !== null && (
          <button type="button" className="admin-ghost-btn" onClick={resetForm}>
            Cancel
          </button>
        )}
      </form>

      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Code</th>
              <th>Course</th>
              <th>Fees</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredCourses.length === 0 ? (
              <tr>
                <td colSpan="4" className="admin-empty-row">
                  No matching courses found.
                </td>
              </tr>
            ) : (
              filteredCourses.map((item) => (
                <tr key={item.id}>
                  <td><strong>{item.code}</strong></td>
                  <td>{item.course}</td>
                  <td><strong>{item.fees}</strong></td>
                  <td className="admin-actions-cell">
                    <button
                      type="button"
                      className="admin-mini-btn"
                      onClick={() => handleEdit(item)}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="admin-mini-btn danger"
                      onClick={() => handleDelete(item.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Courses;