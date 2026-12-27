import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { ArrowRight, Menu, X } from 'lucide-react'
import './Navbar.css'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <nav className="navbar">
      <div className="nav-inner">
        <Link to="/" className="brand" onClick={closeMenu}>
          <span className="brand-symbol">K</span>
          <span className="brand-name">
            KARMA <span>×</span> AARAMBH
            <small>SAFARNAMA 2027</small>
          </span>
        </Link>

        <div className={`nav-links ${menuOpen ? 'nav-active' : ''}`}>
          <NavLink
            to="/"
            end
            className={({ isActive }) => (isActive ? 'nav-current' : '')}
            onClick={closeMenu}
          >
            Home
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) => (isActive ? 'nav-current' : '')}
            onClick={closeMenu}
          >
            About
          </NavLink>
          <NavLink
            to="/events"
            className={({ isActive }) => (isActive ? 'nav-current' : '')}
            onClick={closeMenu}
          >
            Events
          </NavLink>
          <NavLink
            to="/rules"
            className={({ isActive }) => (isActive ? 'nav-current' : '')}
            onClick={closeMenu}
          >
            Rules
          </NavLink>
          <NavLink
            to="/contingent"
            className={({ isActive }) => (isActive ? 'nav-current' : '')}
            onClick={closeMenu}
          >
            Contingent
          </NavLink>
          <NavLink
            to="/contact"
            className={({ isActive }) => (isActive ? 'nav-current' : '')}
            onClick={closeMenu}
          >
            Contact
          </NavLink>
          <NavLink
            to="/register"
            className="nav-register"
            onClick={closeMenu}
          >
            Register <ArrowRight size={15} />
          </NavLink>
        </div>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>
    </nav>
  )
}

export default Navbar