import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export function BrandMark() {
  return (
    <svg
      className="brand-mark"
      viewBox="0 0 32 32"
      role="img"
      aria-label="BrandLink mark"
    >
      <path
        className="brand-mark-outline brand-mark-outline--top"
        d="M11.4 20.6 8.9 23.1a5.6 5.6 0 0 1-7.9-7.9l4.2-4.2a5.6 5.6 0 0 1 7.9 0"
      />
      <path
        className="brand-mark-outline brand-mark-outline--bottom"
        d="m20.6 11.4 2.5-2.5a5.6 5.6 0 1 1 7.9 7.9l-4.2 4.2a5.6 5.6 0 0 1-7.9 0"
      />
      <path className="brand-mark-bridge" d="m10.2 21.8 11.6-11.6" />
      <circle className="brand-mark-accent" cx="16" cy="16" r="2.1" />
    </svg>
  );
}

function Navbar({ darkMode, setDarkMode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const goToSection = (section) => {
    setMenuOpen(false);

    if (window.location.pathname !== "/") {
      navigate("/");
      
      setTimeout(() => {
        document.getElementById(section)?.scrollIntoView({
          behavior: "smooth"
        });
      }, 100);
    } else {
      document.getElementById(section)?.scrollIntoView({
        behavior: "smooth"
      });
    }
  };

  return (
    <nav className="navbar">
      <div className="nav-container">

        {/* LOGO */}
        <Link
          to="/"
          className="logo"
          onClick={() => setMenuOpen(false)}
        >
          <span className="logo-icon">
            <BrandMark />
          </span>
          <span className="logo-wordmark">BrandLink</span>
        </Link>

        {/* NAV LINKS */}
        <div className={`nav-links ${menuOpen ? "active" : ""}`}>

          <button onClick={() => goToSection("home")}>
            Home
          </button>

          <button onClick={() => goToSection("creators")}>
            Creators
          </button>

          <button onClick={() => goToSection("campaigns")}>
            Campaigns
          </button>

          <button onClick={() => goToSection("about")}>
            About
          </button>

        </div>

        {/* NAV BUTTONS */}
        <div className="nav-buttons">

          {/* THEME */}
          <button
            className="theme-btn"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? "☀️" : "🌙"}
          </button>

          {/* LOGIN */}
          <Link
            to="/login"
            className="login-btn"
          >
            Login
          </Link>

          {/* GET STARTED */}
          <Link to="/signup" className="signup-btn">
           Get Started
          </Link>

        </div>

        {/* HAMBURGER */}
        <button
          className="menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

      </div>
    </nav>
  );
}

export default Navbar;