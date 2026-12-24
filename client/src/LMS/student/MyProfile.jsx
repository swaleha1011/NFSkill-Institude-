import { useState } from "react";
import "./MyProfile.css";

function MyProfile() {
  const savedProfile = JSON.parse(localStorage.getItem("nfskills_student_profile") || "null");

  const [profile, setProfile] = useState(
    savedProfile || {
      fullName: "Swaleha Shaikh",
      email: "swaleha@nfskills.example",
      phone: "+91 98765 43210",
      batch: "React & Web Batch 2026",
      city: "Mumbai",
    }
  );
  const [savedMsg, setSavedMsg] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
    setSavedMsg("");
  };

  const handleSave = (e) => {
    e.preventDefault();
    localStorage.setItem("nfskills_student_profile", JSON.stringify(profile));
    setSavedMsg("Profile details saved.");
  };

  return (
    <div className="profile-page">
      <div className="profile-header">
        <div>
          <h2>My Profile</h2>
          <p>Manage your student account details.</p>
        </div>
      </div>

      <form className="profile-card" onSubmit={handleSave}>
        <div className="profile-grid">
          <div className="profile-field">
            <label>Full Name</label>
            <input
              type="text"
              name="fullName"
              value={profile.fullName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="profile-field">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={profile.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="profile-field">
            <label>Phone</label>
            <input
              type="text"
              name="phone"
              value={profile.phone}
              onChange={handleChange}
            />
          </div>

          <div className="profile-field">
            <label>Batch</label>
            <input
              type="text"
              name="batch"
              value={profile.batch}
              onChange={handleChange}
            />
          </div>

          <div className="profile-field">
            <label>City</label>
            <input
              type="text"
              name="city"
              value={profile.city}
              onChange={handleChange}
            />
          </div>
        </div>

        {savedMsg && <p className="profile-saved-msg">{savedMsg}</p>}

        <button type="submit" className="profile-save-btn">
          Save Profile
        </button>
      </form>
    </div>
  );
}

export default MyProfile;