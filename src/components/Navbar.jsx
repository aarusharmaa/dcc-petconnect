import "../styles/navbar.css";
import { FaUserCircle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Navbar() {
  const navigate = useNavigate();

  const [active, setActive] = useState("home");
  const [isDark, setIsDark] = useState(true);

  const sections = ["home", "telehealth", "about", "services", "referral"];


  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };


  useEffect(() => {
    const handleScroll = () => {
      let current = "home";

      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;

        const rect = el.getBoundingClientRect();

        if (rect.top <= 120 && rect.bottom >= 120) {
          current = id;
        }
      });

      setActive(current);

      // 🔥 DARK / LIGHT SWITCH
      if (current === "home") {
        setIsDark(true);
      } else {
        setIsDark(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className={`navbar ${isDark ? "dark" : "light"}`}>
      {/* LEFT */}
      <div className="nav-left" onClick={() => scrollTo("home")}>
        <img src="/images/logo.png" alt="logo" />
      </div>

      {/* CENTER */}
      <div className="nav-center">
        <div
          className={`nav-link ${active === "home" ? "active" : ""}`}
          onClick={() => scrollTo("home")}
        >
          Home
        </div>

        <div
          className={`nav-link ${active === "telehealth" ? "active" : ""}`}
          onClick={() => scrollTo("telehealth")}
        >
          Telehealth
        </div>

        {/* ABOUT */}
        <div className="nav-item">
          <div className={`nav-link ${active === "about" ? "active" : ""}`}>
            About
          </div>

          <div className="dropdown-menu">
            <div className="dropdown-item">Mission & Vision</div>
            <div className="dropdown-item">Blog</div>
            <div className="dropdown-item">Team</div>
            <div className="dropdown-item">Contact Us</div>
          </div>
        </div>

        {/* SERVICES */}
        <div className="nav-item">
          <div className={`nav-link ${active === "services" ? "active" : ""}`}>
            Services
          </div>

          <div className="dropdown-menu">
            <div className="dropdown-item">Offerings</div>
            <div className="dropdown-item">Packages</div>
            <div className="dropdown-item">Recommendations</div>
          </div>
        </div>

        <div
          className={`nav-link ${active === "referral" ? "active" : ""}`}
          onClick={() => scrollTo("referral")}
        >
          Referral
        </div>

        {/* 🔥 ANIMATED INDICATOR */}
        <div className={`nav-indicator ${active}`}></div>
      </div>

      {/* RIGHT */}
      <div className="nav-right">
        <FaUserCircle
          size={24}
          onClick={() => navigate("/login")}
          className="profile-icon"
        />

        <button
          className="call-btn"
          onClick={() => window.open("tel:9311560101")}
        >
          Call Now
        </button>
      </div>
    </div>
  );
}