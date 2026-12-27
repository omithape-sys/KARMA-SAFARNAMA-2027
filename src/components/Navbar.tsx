import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import './Navbar.css';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand" onClick={closeMenu}>
          <img
            src="/safarnama-logo.webp"
            alt="SAFARNAMA 2027 Logo"
            className="navbar-logo-img"
          />
          <div className="navbar-brand-text">
            <span className="brand-main">KARMA × AARAMBH</span>
            <span className="brand-sub">SAFARNAMA 2027</span>
          </div>
        </Link>

        <button
          className={`navbar-toggle ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav className={`navbar-links ${menuOpen ? 'active' : ''}`}>
          <NavLink to="/" end onClick={closeMenu}>Home</NavLink>
          <NavLink to="/about" onClick={closeMenu}>About</NavLink>
          <NavLink to="/events" onClick={closeMenu}>Events</NavLink>
          <NavLink to="/rules" onClick={closeMenu}>Rules</NavLink>
          <NavLink to="/contingent" onClick={closeMenu}>Contingent</NavLink>
          <NavLink to="/contact" onClick={closeMenu}>Contact</NavLink>
          <Link to="/register" className="navbar-register-btn" onClick={closeMenu}>
            Register →
          </Link>
        </nav>
      </div>
    </header>
  );
}