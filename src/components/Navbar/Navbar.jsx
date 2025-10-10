import React, { useState, useRef, useEffect } from "react";
import "./Navbar.css";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);

  // Lock scroll when menu is open on mobile
  useEffect(() => {
    if (isOpen && window.innerWidth <= 800) {
      document.body.classList.add("no-scroll");
    } else {
      document.body.classList.remove("no-scroll");
    }
    return () => document.body.classList.remove("no-scroll");
  }, [isOpen]);

  // Close menu when clicking outside or resizing
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target) &&
        !event.target.closest(".hamburger")
      ) {
        setIsOpen(false);
      }
    };
    const handleResize = () => {
      if (window.innerWidth > 800) setIsOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("resize", handleResize);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <nav className="navbar">
      <div className="nav-container">
        <a href="/" className="nav-logo" onClick={() => setIsOpen(false)}>
          <span className="brand-name">
            <span className="r-color primary-color">R</span>adhe
            <span className="d-color secondary-color">D</span>ispo
            <span className="w-color primary-color">W</span>orld™
          </span>
        </a>
        <div
          className={`hamburger ${isOpen ? "active" : ""}`}
          onClick={() => setIsOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={isOpen}
        >
          <span />
          <span />
          <span />
        </div>
        <div
          className={`nav-menu${isOpen ? " open" : ""}`}
          ref={menuRef}
          aria-hidden={!isOpen && window.innerWidth <= 800}
        >
          <button
            className="mobile-close-btn"
            onClick={() => setIsOpen(false)}
            aria-label="Close menu"
          >
            &times;
          </button>
          <ul className="nav-links">
            <li>
              <a href="/" onClick={() => setIsOpen(false)}>
                Home <span className="footer-icon">🏠</span>
              </a>
            </li>
            <li>
              <a href="/products" onClick={() => setIsOpen(false)}>
                Product <span className="footer-icon">📦</span>
              </a>
            </li>
            <li>
              <a href="/about" onClick={() => setIsOpen(false)}>
                About Us <span className="footer-icon">ℹ️</span>
              </a>
            </li>
            <li>
              <a href="/contact" onClick={() => setIsOpen(false)}>
                Contact Us <span className="footer-icon">📞</span>
              </a>
            </li>
            <li>
              <a href="/gallery" onClick={() => setIsOpen(false)}>
                Gallery <span className="footer-icon">🖼️</span>
              </a>
            </li>
          </ul>
          <ul className="mobile-icons">
            <a
              href="https://wa.me/918980005230"
              target="_blank"
              rel="noopener noreferrer"
              className="whatsapp-link"
              onClick={() => setIsOpen(false)}
            >
              WhatsApp
            </a>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

