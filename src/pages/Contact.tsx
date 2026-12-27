import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  Phone,
  Mail,
  MapPin,
  CalendarDays,
  Users,
  Award,
  ExternalLink,
  Building2
} from 'lucide-react'
import './Contact.css'

const SAFARNAMA_EMAIL = 'safarnamapvg12@gmail.com'

const contingentLeaders = [
  {
    name: 'Mr. Om Bhanushali',
    role: 'Contingent Leader',
    phone: '91529 09132',
    tel: '+919152909132'
  },
  {
    name: 'Ms. Sejal Jasiwar',
    role: 'Contingent Leader',
    phone: '98921 18123',
    tel: '+919892118123'
  },
  {
    name: 'Ms. Bhoomi Thorat',
    role: 'Contingent Leader',
    phone: '99872 57977',
    tel: '+919987257977'
  }
]

const facultyIncharges = [
  {
    department: 'DLLE Department',
    role: 'Extension Incharges',
    names: ['Asst. Prof. Poonam Goud', 'Asst. Prof. Meena Patel']
  },
  {
    department: 'Cultural Committee',
    role: 'Cultural Committee Incharges',
    names: ['Asst. Prof. Kiran Sahani', 'Asst. Prof. Vishakha']
  }
]

const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Pune+Vidyarthi+Griha+College+of+Science+and+Technology+Ghatkopar+East+Mumbai+400077'

function Contact() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <main className="contact-page">
      {/* PAGE HERO */}
      <section className="contact-hero">
        <div className="contact-hero-inner">
          <Link to="/" className="back-link">
            <ArrowLeft size={15} /> BACK TO HOME
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="contact-label">
              <span>✦</span>
              GET IN TOUCH
              <span>✦</span>
            </div>

            <h1>
              Contact <span>Team Safarnama.</span>
            </h1>

            <p className="contact-subtitle">
              Have questions about competitions, Contingent Codes, or
              registrations? Reach out to our Contingent Leaders, email us, or
              visit our campus in Ghatkopar East, Mumbai.
            </p>
          </motion.div>
        </div>
      </section>

      {/* CONTINGENT LEADERS CONTACT */}
      <section className="contact-cl-section">
        <div className="contact-container">
          <div className="contact-section-header">
            <span className="contact-eyebrow">
              <Users size={15} /> STUDENT COORDINATION
            </span>
            <h2>
              Contingent <span>Leaders</span>
            </h2>
            <p>
              For college registrations, Contingent Code (CC) allotment, and
              event queries:
            </p>
          </div>

          <div className="contact-cl-grid">
            {contingentLeaders.map((leader, idx) => (
              <motion.article
                className="contact-cl-card"
                key={leader.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
              >
                <span className="contact-cl-badge">
                  <Award size={14} /> {leader.role}
                </span>
                <h3>{leader.name}</h3>
                <a href={`tel:${leader.tel}`} className="contact-call-btn">
                  <Phone size={15} /> {leader.phone}
                </a>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* VENUE & FACULTY SECTION */}
      <section className="contact-venue-section">
        <div className="contact-container">
          <div className="venue-faculty-grid">
            {/* CAMPUS VENUE CARD */}
            <div className="venue-card">
              <span className="contact-eyebrow light">
                <Building2 size={15} /> FESTIVAL VENUE &amp; OFFICIAL MAIL
              </span>
              <h2>
                Pune Vidyarthi Griha&apos;s College of{' '}
                <span>Science &amp; Technology</span>
              </h2>
              <p className="venue-affiliation">
                Affiliated to University of Mumbai
              </p>

              <div className="venue-details">
                <div>
                  <MapPin size={18} />
                  <span>
                    CTS-218, Br. Nath Pai Nagar, Ghatkopar (E), Mumbai – 400077
                  </span>
                </div>
                <div>
                  <CalendarDays size={18} />
                  <span>12th &amp; 13th January 2027 • 9:00 AM Onwards</span>
                </div>
                <div>
                  <Mail size={18} />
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

              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="venue-map-btn"
              >
                OPEN IN GOOGLE MAPS <ExternalLink size={15} />
              </a>
            </div>

            {/* FACULTY INCHARGES */}
            <div className="faculty-stack">
              {facultyIncharges.map((group) => (
                <div className="faculty-card" key={group.department}>
                  <span className="faculty-dept">{group.department}</span>
                  <h3>{group.role}</h3>
                  <ul>
                    {group.names.map((name) => (
                      <li key={name}>{name}</li>
                    ))}
                  </ul>
                </div>
              ))}

              <div className="contact-quick-cta">
                <div>
                  <h4>Ready to Register?</h4>
                  <p>Submit your Day 1 or Day 2 entries online.</p>
                </div>
                <Link to="/register" className="contact-register-btn">
                  REGISTER <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Contact