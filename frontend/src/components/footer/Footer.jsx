import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-logo">
        🐝 NewsBee
      </div>

      <p className="footer-text">Your trusted news source</p>

      <div className="footer-links">
        <a href="#">About</a>
        <a href="#">Privacy</a>
        <a href="#">Contact</a>
      </div>

      <p className="footer-copy">
        © 2025 NewsBee. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;
