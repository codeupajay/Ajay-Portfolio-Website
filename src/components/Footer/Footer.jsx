import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  // Current year dynamically get karna achha practice hai
  const currentYear = new Date().getFullYear();

  return (
    <footer className="portfolio-footer">
      <p className="footer-text">
        &copy; {currentYear} | Designed &amp; Crafted with &lt;❤️&gt; by
        <Link to="/profile">
          <span className="unique-name"> Ajay Vishwakarma</span>.
        </Link>
      </p>
    </footer>
  );
};

export default Footer;
