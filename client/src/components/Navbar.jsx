
import { NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">

      {/* Website Logo */}
      <div className="logo">
        <NavLink to="/">
          <img
            src="/images/LOGO1-150x150.webq.jpg"
            alt="NF Skills Logo"
          />
        </NavLink>
      </div>

      {/* Navigation Links */}
      <ul className="nav-links">

        <li>
          <NavLink to="/" end>Home</NavLink>
        </li>

        <li>
          <NavLink to="/about">About Us</NavLink>
        </li>

        <li>
          <NavLink to="/courses">Courses</NavLink>
        </li>

        {/* Trainers Dropdown */}
        <li className="dropdown">
          <NavLink to="/trainers">Trainers ▾</NavLink>

          <ul className="dropdown-menu">
            <li>
              <NavLink to="/online-training">
                Online Training
              </NavLink>
            </li>

            <li>
              <NavLink to="/classroom-training">
                Classroom Training
              </NavLink>
            </li>
          </ul>
        </li>

        <li>
          <NavLink to="/why-choose-us">
            Why Choose Us
          </NavLink>
        </li>

        {/* Login Dropdown */}
        <li className="dropdown">
          <span className="login-btn">Login ▾</span>

          <ul className="dropdown-menu">
            <li>
              <NavLink to="/login">Student Login</NavLink>
            </li>

            <li>
              <NavLink to="/admin-login">Admin Login</NavLink>
            </li>
          </ul>
        </li>

      </ul>
    </nav>
  );
}

export default Navbar;
