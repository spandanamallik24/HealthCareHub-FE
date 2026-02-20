import { NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <div className="logo">
          <div className="logo-icon">❤</div>
          <span className="logo-text">MediCareHub</span>
        </div>

        {/* Links */}
        <div className="nav-links">
          <NavLink to="/" className="nav-link">
            Home
          </NavLink>

          <NavLink to="/hospitals" className="nav-link">
            Hospitals
          </NavLink>

          <NavLink to="/dashboard" className="nav-link">
            Dashboard
          </NavLink>

          <NavLink to="/doctor-signup" className="nav-link">
            Doctor Signup
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;