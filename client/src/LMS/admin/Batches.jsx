import React, { useState } from "react";
import "./Batches.css";

const NFSKILLS_COURSES = [
  "AWS",
  "Azure",
  "Cloud Computing",
  "Cybersecurity",
  "Digital Marketing",
  "English Speaking",
  "Full Stack Developer",
  "IT Infra Pro",
  "Linux",
  "Programming Language",
];

const INITIAL_BATCHES = [
  {
    id: 1,
    name: "FSD Morning Cohort A",
    course: "Full Stack Developer",
    instructor: "Rahul Verma",
    timing: "Mon-Fri · 08:30 AM",
    seats: "24 / 30",
    status: "Active",
  },
  {
    id: 2,
    name: "AWS Evening Lab",
    course: "AWS",
    instructor: "Priya Nair",
    timing: "Tue/Thu/Sat · 06:00 PM",
    seats: "18 / 25",
    status: "Scheduled",
  },
  {
    id: 3,
    name: "Cybersecurity Weekend Batch",
    course: "Cybersecurity",
    instructor: "Arjun Mehta",
    timing: "Sat-Sun · 11:00 AM",
    seats: "20 / 20",
    status: "Completed",
  },
];

const Batches = () => {
  const [batches, setBatches] = useState(INITIAL_BATCHES);
  const [filterStatus, setFilterStatus] = useState("All");
  const [notice, setNotice] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    course: NFSKILLS_COURSES[0],
    instructor: "",
    timing: "",
    seats: "0 / 30",
    status: "Scheduled",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddBatch = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.course.trim()) {
      setNotice("Please enter a batch name and select a course.");
      return;
    }

    setBatches((prev) => [
      {
        id: Date.now(),
        name: formData.name.trim(),
        course: formData.course,
        instructor: formData.instructor.trim() || "TBA",
        timing: formData.timing.trim() || "TBD",
        seats: formData.seats.trim() || "0 / 30",
        status: formData.status,
      },
      ...prev,
    ]);

    setNotice("Batch created.");
    setFormData({
      name: "",
      course: NFSKILLS_COURSES[0],
      instructor: "",
      timing: "",
      seats: "0 / 30",
      status: "Scheduled",
    });
  };

  const handleStatusChange = (id, nextStatus) => {
    setBatches((prev) =>
      prev.map((batch) =>
        batch.id === id ? { ...batch, status: nextStatus } : batch
      )
    );
    setNotice("Batch status updated.");
  };

  const handleDeleteBatch = (id) => {
    setBatches((prev) => prev.filter((batch) => batch.id !== id));
    setNotice("Batch removed.");
  };

  const visibleBatches =
    filterStatus === "All"
      ? batches
      : batches.filter((batch) => batch.status === filterStatus);

  return (
    <div className="batches-module">
      <div className="batches-head">
        <div>
          <span className="batches-kicker">NFskills Timetables</span>
          <h2>Batches & Instructors</h2>
        </div>

        <select
          className="batches-filter-select"
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
        >
          <option value="All">All Batches</option>
          <option value="Active">Active</option>
          <option value="Scheduled">Scheduled</option>
          <option value="Completed">Completed</option>
        </select>
      </div>

      {notice && <div className="batches-notice">{notice}</div>}

      <form className="batches-form" onSubmit={handleAddBatch}>
        <input
          type="text"
          name="name"
          placeholder="Batch Name"
          value={formData.name}
          onChange={handleChange}
        />

        <select name="course" value={formData.course} onChange={handleChange}>
          {NFSKILLS_COURSES.map((courseName) => (
            <option key={courseName} value={courseName}>
              {courseName}
            </option>
          ))}
        </select>

        <input
          type="text"
          name="instructor"
          placeholder="Instructor"
          value={formData.instructor}
          onChange={handleChange}
        />

        <input
          type="text"
          name="timing"
          placeholder="Timing (e.g. Mon-Fri 5 PM)"
          value={formData.timing}
          onChange={handleChange}
        />

        <input
          type="text"
          name="seats"
          placeholder="Seats (e.g. 12 / 30)"
          value={formData.seats}
          onChange={handleChange}
        />

        <button type="submit" className="batches-primary-btn">
          Create Batch
        </button>
      </form>

      <div className="batches-table-wrap">
        <table className="batches-table">
          <thead>
            <tr>
              <th>Batch</th>
              <th>Course</th>
              <th>Instructor</th>
              <th>Timing</th>
              <th>Seats</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {visibleBatches.length === 0 ? (
              <tr>
                <td colSpan="7" className="batches-empty-row">
                  No batches found for this filter.
                </td>
              </tr>
            ) : (
              visibleBatches.map((batch) => (
                <tr key={batch.id}>
                  <td>
                    <strong>{batch.name}</strong>
                  </td>
                  <td>{batch.course}</td>
                  <td>{batch.instructor}</td>
                  <td>{batch.timing}</td>
                  <td>{batch.seats}</td>
                  <td>
                    <select
                      className={`batches-status-select status-${batch.status.toLowerCase()}`}
                      value={batch.status}
                      onChange={(e) =>
                        handleStatusChange(batch.id, e.target.value)
                      }
                    >
                      <option value="Scheduled">Scheduled</option>
                      <option value="Active">Active</option>
                      <option value="Completed">Completed</option>
                    </select>
                  </td>
                  <td>
                    <button
                      type="button"
                      className="batches-delete-btn"
                      onClick={() => handleDeleteBatch(batch.id)}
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

export default Batches;