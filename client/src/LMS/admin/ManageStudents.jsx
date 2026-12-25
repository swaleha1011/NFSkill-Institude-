
import React, { useState, useEffect, useCallback } from "react";
import "./ManageStudents.css";

const API_URL = `${import.meta.env.VITE_API_URL}/api/student-auth`;
const ManageStudents = () => {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Generated credentials
  const [credentials, setCredentials] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    course: "",
    batch: "",
  });

  // Admin authentication
  const getHeaders = () => {
    const token = localStorage.getItem("nfskills_admin_token");

    return {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    };
  };

  // Fetch all students from backend
  const fetchStudents = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${API_URL}/admin/students`, {
        method: "GET",
        headers: getHeaders(),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to fetch students.");
      }

      setStudents(data.students || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStudents();
  }, [fetchStudents]);

  // Form input handling
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Create student through backend
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");

      const response = await fetch(`${API_URL}/admin/create`, {
        method: "POST",
        headers: getHeaders(),
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Student creation failed.");
      }

      // Display generated username and temporary password
      setCredentials(data.credentials);

      // Refresh student list
      await fetchStudents();

      // Reset form
      setFormData({
        name: "",
        email: "",
        course: "",
        batch: "",
      });

      setShowForm(false);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  // Copy credentials
  const copyCredentials = async () => {
    if (!credentials) return;

    const text = `NFSkills Student Login Credentials

Name: ${credentials.name}
Username: ${credentials.username}
Temporary Password: ${credentials.temporaryPassword}

Please use these credentials to login to the NFSkills Student Portal.`;

    try {
      await navigator.clipboard.writeText(text);
      alert("Student login credentials copied successfully!");
    } catch {
      alert("Unable to copy credentials. Please copy them manually.");
    }
  };

  // Delete student
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) return;

    try {
      setError("");

      const response = await fetch(
        `${API_URL}/admin/students/${id}`,
        {
          method: "DELETE",
          headers: getHeaders(),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to delete student.");
      }

      setStudents((prev) =>
        prev.filter((student) => student._id !== id)
      );

      alert("Student deleted successfully!");
    } catch (err) {
      setError(err.message);
    }
  };

  // Search students
  const filteredStudents = students.filter((student) =>
    `${student.name} ${student.email || ""} ${student.username || ""}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="manage-students">

      {/* Header */}
      <div className="students-header">
        <div>
          <h2>Manage Students</h2>
          <p>Manage all registered students here.</p>
        </div>

        <button
          className="add-student-btn"
          onClick={() => {
            setShowForm(!showForm);
            setCredentials(null);
            setError("");
          }}
        >
          + Add Student
        </button>
      </div>

      {/* Error Message */}
      {error && (
        <div className="student-error">
          {error}
        </div>
      )}

      {/* Add Student Form */}
      {showForm && (
        <form className="student-form" onSubmit={handleSubmit}>
          <h3>Add New Student</h3>

          <input
            name="name"
            placeholder="Student Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            name="course"
            placeholder="Course Name"
            value={formData.course}
            onChange={handleChange}
            required
          />

          <input
            name="batch"
            placeholder="Batch Name"
            value={formData.batch}
            onChange={handleChange}
            required
          />

          <button type="submit" disabled={saving}>
            {saving ? "Creating Student..." : "Create Student"}
          </button>
        </form>
      )}

      {/* Generated Credentials */}
      {credentials && (
        <div className="student-credentials">
          <h3>Student Created Successfully!</h3>

          <p>
            Share these login credentials with the student.
            The temporary password is displayed only once.
          </p>

          <div className="credential-item">
            <span>Student Name</span>
            <strong>{credentials.name}</strong>
          </div>

          <div className="credential-item">
            <span>Username</span>
            <strong>{credentials.username}</strong>
          </div>

          <div className="credential-item">
            <span>Temporary Password</span>
            <strong>{credentials.temporaryPassword}</strong>
          </div>

          <button
            type="button"
            className="copy-credentials-btn"
            onClick={copyCredentials}
          >
            Copy Login Credentials
          </button>

          <button
            type="button"
            className="close-credentials-btn"
            onClick={() => setCredentials(null)}
          >
            Close
          </button>
        </div>
      )}

      {/* Search */}
      <div className="students-search">
        <input
          type="text"
          placeholder="Search students..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Students Table */}
      <div className="students-table-wrapper">
        <table className="students-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Username</th>
              <th>Email</th>
              <th>Course</th>
              <th>Batch</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="7" className="no-students">
                  Loading students...
                </td>
              </tr>
            ) : filteredStudents.length > 0 ? (
              filteredStudents.map((student) => (
                <tr key={student._id}>
                  <td>{student.name}</td>
                  <td>{student.username}</td>
                  <td>{student.email || "-"}</td>
                  <td>{student.course}</td>
                  <td>{student.batch}</td>

                  <td>
                    <span className="student-status">
                      {student.status}
                    </span>
                  </td>

                  <td>
                    <button
                      className="delete-student-btn"
                      onClick={() => handleDelete(student._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="no-students">
                  No students found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <p className="students-total">
        Total Students: {students.length}
      </p>

    </div>
  );
};

export default ManageStudents;
