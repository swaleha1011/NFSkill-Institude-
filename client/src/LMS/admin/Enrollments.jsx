
import React, { useState, useEffect } from "react";
import "./ManageStudents.css";

const API_URL = `${import.meta.env.VITE_API_URL}/api/student-auth`;
const ManageStudents = () => {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [credentials, setCredentials] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    course: "",
    batch: "",
  });

  // Admin authentication token
  const getHeaders = () => {
    const token = localStorage.getItem("nfskills_admin_token");

    return {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    };
  };

  // Fetch all students from MongoDB
  const fetchStudents = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `${API_URL}/admin/students`,
        {
          method: "GET",
          headers: getHeaders(),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch students.");
      }

      setStudents(data.students || []);
    } catch (err) {
      setError(err.message || "Unable to load students.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Reset form
  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      course: "",
      batch: "",
    });

    setEditingId(null);
    setShowForm(false);
  };

  // Add or Update Student
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");
      setSuccess("");
      setCredentials(null);

      const isEditing = Boolean(editingId);

      const url = isEditing
        ? `${API_URL}/admin/students/${editingId}`
        : `${API_URL}/admin/create`;

      const response = await fetch(url, {
        method: isEditing ? "PUT" : "POST",
        headers: getHeaders(),
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Student operation failed.");
      }

      if (isEditing) {
        setSuccess("Student updated successfully.");
      } else {
        setCredentials(data.credentials);
        setSuccess("Student account created successfully.");
      }

      resetForm();
      await fetchStudents();
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setSaving(false);
    }
  };

  // Edit Student
  const handleEdit = (student) => {
    setFormData({
      name: student.name || "",
      email: student.email || "",
      course: student.course || "",
      batch: student.batch || "",
    });

    setEditingId(student._id);
    setShowForm(true);
    setError("");
    setSuccess("");
    setCredentials(null);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Activate / Deactivate Student
  const handleStatusChange = async (student) => {
    const newStatus =
      student.status === "Active" ? "Inactive" : "Active";

    const confirmed = window.confirm(
      `Are you sure you want to ${newStatus.toLowerCase()} this student?`
    );

    if (!confirmed) return;

    try {
      setError("");
      setSuccess("");

      const response = await fetch(
        `${API_URL}/admin/students/${student._id}/status`,
        {
          method: "PATCH",
          headers: getHeaders(),
          body: JSON.stringify({ status: newStatus }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Status update failed.");
      }

      setSuccess(data.message);
      await fetchStudents();
    } catch (err) {
      setError(err.message || "Unable to update status.");
    }
  };

  // Delete Student
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to permanently delete this student?"
    );

    if (!confirmed) return;

    try {
      setError("");
      setSuccess("");

      const response = await fetch(
        `${API_URL}/admin/students/${id}`,
        {
          method: "DELETE",
          headers: getHeaders(),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Delete failed.");
      }

      setSuccess("Student deleted successfully.");
      await fetchStudents();
    } catch (err) {
      setError(err.message || "Unable to delete student.");
    }
  };

  // Copy generated credentials
  const copyCredentials = async () => {
    if (!credentials) return;

    const text = `NFSkills Student Login Details
Name: ${credentials.name}
Username: ${credentials.username}
Temporary Password: ${credentials.temporaryPassword}`;

    try {
      await navigator.clipboard.writeText(text);
      setSuccess("Student credentials copied successfully.");
    } catch {
      setError("Unable to copy credentials. Please copy manually.");
    }
  };

  // Search Students
  const filteredStudents = students.filter((student) =>
    `${student.name} ${student.email || ""} ${
      student.username
    } ${student.course} ${student.batch}`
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
            if (showForm) {
              resetForm();
            } else {
              setEditingId(null);
              setFormData({
                name: "",
                email: "",
                course: "",
                batch: "",
              });
              setShowForm(true);
            }
            setError("");
            setSuccess("");
            setCredentials(null);
          }}
        >
          {showForm ? "Cancel" : "+ Add Student"}
        </button>
      </div>

      {/* Error Message */}
      {error && (
        <p style={{ color: "red", marginBottom: "15px" }}>
          {error}
        </p>
      )}

      {/* Success Message */}
      {success && (
        <p style={{ color: "green", marginBottom: "15px" }}>
          {success}
        </p>
      )}

      {/* Generated Credentials */}
      {credentials && (
        <div
          style={{
            background: "#f1f4f8",
            border: "1px solid #C6A04A",
            padding: "20px",
            borderRadius: "10px",
            marginBottom: "20px",
            color: "#142D4E",
          }}
        >
          <h3>Student Account Created!</h3>

          <p><strong>Name:</strong> {credentials.name}</p>
          <p><strong>Username:</strong> {credentials.username}</p>
          <p>
            <strong>Temporary Password:</strong>{" "}
            {credentials.temporaryPassword}
          </p>

          <button
            type="button"
            className="add-student-btn"
            onClick={copyCredentials}
            style={{ marginTop: "10px" }}
          >
            Copy Login Credentials
          </button>

          <p style={{ marginTop: "10px", fontSize: "13px" }}>
            Save these credentials securely. The temporary password
            will not be shown again.
          </p>
        </div>
      )}

      {/* Add / Edit Student Form */}
      {showForm && (
        <form className="student-form" onSubmit={handleSubmit}>
          <h3>
            {editingId ? "Edit Student" : "Add New Student"}
          </h3>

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
            placeholder="Email Address (Optional)"
            value={formData.email}
            onChange={handleChange}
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
            {saving
              ? "Please Wait..."
              : editingId
              ? "Update Student"
              : "Save Student"}
          </button>
        </form>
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
              <th>Email</th>
              <th>Username</th>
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
                  <td>{student.email || "-"}</td>
                  <td>{student.username}</td>
                  <td>{student.course}</td>
                  <td>{student.batch}</td>

                  <td>
                    <span
                      className="student-status"
                      style={{
                        background:
                          student.status === "Active"
                            ? "#e6f7ec"
                            : "#ffe5e5",
                        color:
                          student.status === "Active"
                            ? "#168443"
                            : "#dc3545",
                      }}
                    >
                      {student.status}
                    </span>
                  </td>

                  <td>
                    <button
                      className="add-student-btn"
                      onClick={() => handleEdit(student)}
                      style={{ margin: "3px" }}
                    >
                      Edit
                    </button>

                    <button
                      className="add-student-btn"
                      onClick={() => handleStatusChange(student)}
                      style={{ margin: "3px" }}
                    >
                      {student.status === "Active"
                        ? "Deactivate"
                        : "Activate"}
                    </button>

                    <button
                      className="delete-student-btn"
                      onClick={() => handleDelete(student._id)}
                      style={{ margin: "3px" }}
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

      {/* Total Students */}
      <p className="students-total">
        Total Students: {students.length}
      </p>

    </div>
  );
};

export default ManageStudents;
