import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./navbar.css";

function Navbar({ lang, onChangeLang }) {
  const [datetime, setDatetime] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const formatted = now.toLocaleString("en-IN", {
        dateStyle: "medium",
        timeStyle: "short",
      });
      setDatetime(formatted);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <nav className="navbar">
      {/* Text Logo */}
      <div className="logo">
        <Link to="/">
          🐝 <span className="logo-text">NewsBee</span>
        </Link>
      </div>

      {/* Date & Time */}
      <div className="datetime">{datetime}</div>

      {/* Language Buttons */}
      <div className="lang-switch">
        <button onClick={() => onChangeLang("en")}>EN</button>
        <button onClick={() => onChangeLang("ml")}>ML</button>
        <button onClick={() => onChangeLang("ta")}>TA</button>
      </div>

      {/* Navigation Links */}
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/admin/login">Admin</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;
