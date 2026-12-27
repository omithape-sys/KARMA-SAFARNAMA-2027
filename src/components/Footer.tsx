import { Link } from 'react-router-dom'
import { MapPin, CalendarDays, Mail } from 'lucide-react'
import './Footer.css'

const SAFARNAMA_EMAIL = 'safarnamapvg12@gmail.com'

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-grid">
          {/* BRAND COLUMN */}
          <div className="footer-brand-col">
            <Link to="/" className="footer-brand">
              <span className="brand-symbol">K</span>
              <span className="brand-name">
                KARMA <span>×</span> AARAMBH
                <small>SAFARNAMA 2027</small>
              </span>
            </Link>
            <p className="footer-tagline">
              “Har Mod Ek Nayi Kahani, Har Manzil Ek Nayi Nishani.”
            </p>
            <p className="footer-org">
              Organised by DLLE Department &amp; Cultural Committee, Pune
              Vidyarthi Griha&apos;s College of Science &amp; Technology.
            </p>
          </div>

          {/* QUICK LINKS */}
          <div className="footer-links-col">
            <h4>Explore</h4>
            <ul>
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/about">About</Link>
              </li>
              <li>
                <Link to="/events">Events &amp; Schedule</Link>
              </li>
              <li>
                <Link to="/rules">Rules &amp; Regulations</Link>
              </li>
              <li>
                <Link to="/contingent">Contingent Hub</Link>
              </li>
              <li>
                <Link to="/register">Register</Link>
              </li>
              <li>
                <Link to="/contact">Contact</Link>
              </li>
            </ul>
          </div>

          {/* VENUE & DATES */}
          <div className="footer-info-col">
            <h4>Festival Details</h4>
            <div className="footer-info-item">
              <CalendarDays size={16} />
              <span>12th &amp; 13th January 2027</span>
            </div>
            <div className="footer-info-item">
              <MapPin size={16} />
              <span>
                CTS-218, Br. Nath Pai Nagar, Ghatkopar (E), Mumbai – 400077
              </span>
            </div>
            <div className="footer-info-item">
              <Mail size={16} />
              <a
                href={`mailto:${SAFARNAMA_EMAIL}`}
                style={{
                  color: 'inherit',
                  textDecoration: 'underline',
                  textUnderlineOffset: '3px'
                }}
              >
                {SAFARNAMA_EMAIL}
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © 2027 KARMA × AARAMBH – SAFARNAMA. All Rights Reserved.
          </span>
          <span>PVG&apos;s College of Science &amp; Technology</span>
        </div>
      </div>
    </footer>
  )
}

export default Footer