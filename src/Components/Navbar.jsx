import { useState, useEffect } from "react";
import "./Navbar.css";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  // ⭐ THEME STATE
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("theme") !== "light"
  );

  /* =========================
     NAVIGATION SCROLL
  ========================== */
  const handleNavClick = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
    setIsOpen(false);
  };

  /* =========================
     TRACK ACTIVE SECTION
  ========================== */
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "skill", "services", "contact"];
      let current = "home";

      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 100) {
          current = id;
        }
      });

      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* =========================
     APPLY THEME TO BODY
  ========================== */
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark");
      document.body.classList.remove("light");
      localStorage.setItem("theme", "dark");
    } else {
      document.body.classList.add("light");
      document.body.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  return (
    <>
      <nav className="navbar">
        {/* Logo */}
        <div className="logo">
          <img src="/images/J1.jpg" alt="Logo" />
          <span>JOSE.DEV</span>
        </div>

        {/* Nav Links */}
        <ul className={`nav-links ${isOpen ? "open" : ""}`}>
          <li>
            <a
              className={activeSection === "home" ? "active" : ""}
              onClick={() => handleNavClick("home")}
            >
              Introduction
            </a>
          </li>

          <li>
            <a
              className={activeSection === "about" ? "active" : ""}
              onClick={() => handleNavClick("about")}
            >
              About Me
            </a>
          </li>

          <li>
            <a
              className={activeSection === "skill" ? "active" : ""}
              onClick={() => handleNavClick("skill")}
            >
              Skills
            </a>
          </li>

          <li>
            <a
              className={activeSection === "services" ? "active" : ""}
              onClick={() => handleNavClick("services")}
            >
              Services
            </a>
          </li>

          <li>
            <a
              className={activeSection === "contact" ? "active" : ""}
              onClick={() => handleNavClick("contact")}
            >
              Contact
            </a>
          </li>
        </ul>

     {/* ⭐ THEME SWITCH */}
<div className="theme-switch">
  <input
    type="checkbox"
    id="theme-toggle"
    checked={darkMode}
    onChange={() => setDarkMode(!darkMode)}
  />
  <label htmlFor="theme-toggle" className="switch">
    <span className="icon sun">☀️</span>
    <span className="icon moon">🌙</span>
  </label>
</div>


        {/* Hamburger */}
        <div
          className={`hamburger ${isOpen ? "active" : ""}`}
          onClick={() => setIsOpen(!isOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>
      </nav>

      {isOpen && (
        <div className="overlay" onClick={() => setIsOpen(false)}></div>
      )}
    </>
  );
}
