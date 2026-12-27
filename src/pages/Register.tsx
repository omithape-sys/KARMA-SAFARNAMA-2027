import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  CalendarDays,
  MapPin,
  ShieldAlert,
  Sparkles,
  CheckCircle2
} from 'lucide-react'
import './Register.css'

// OFFICIAL GOOGLE FORM PUBLIC URLS
const DAY_1_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSeYRHwX4z7l9qZgtV3gPVzdwxLPDpapVH7sFddIilBaoZR1Aw/viewform?usp=header'
const DAY_2_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSfT0d3mk8CfNyJWuTSqjRNJs0s5-LI4PwunjdKkCorPewQl_A/viewform?usp=header'

const dayOneList = [
  'Alfaaz – Elocution',
  'Do Raaste, Ek Manzil – Debate',
  'Swaad Ki Manzil / Takraav – Dish Decoration',
  'Mushayiri Mic – Open Mic',
  'Rangmanch Express – Street Play',
  'Rangon Ka Safar – Rangoli',
  'Yaadon Ka Safar – Reel Making'
]

const dayTwoList = [
  'Suron Ka Safar – Singing',
  'Nritya Yatra – Dance',
  'Style Ke Musafir – Best Male & Female',
  'Yaadon Ka Safar – Reel Making'
]

const registrationSteps = [
  {
    step: '01',
    title: 'Choose Your Day',
    description:
      'Open the Day 1 form, Day 2 form, or submit both separately if your college is participating across both days.'
  },
  {
    step: '02',
    title: 'College & CL Details',
    description:
      'Enter your college name, course/department, and the Contingent Leader (CL) or Main Representative contact details.'
  },
  {
    step: '03',
    title: 'Competition-Wise Names',
    description:
      'Select your competitions and enter participant names under each selected competition section only.'
  },
  {
    step: '04',
    title: 'Confirm & Receive Mail',
    description:
      'Accept the declaration and submit. An official confirmation email will be sent to the CL email address.'
  }
]

const keyReminders = [
  'Participating in both days? Please submit both the Day 1 and Day 2 registration forms separately.',
  'Open to both DLLE and non-DLLE college students.',
  'Carry a valid College ID card at all times on campus.',
  'Report to your respective event venue 30 minutes prior to the scheduled time.',
  'Use your allotted Contingent Code (CC) for identification — revealing your college name leads to disqualification.',
  'For Singing, Dance, and Style Ke Musafir, music tracks must be submitted in advance as per brochure rules.'
]

function Register() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <main className="register-page">
      {/* PAGE HERO */}
      <section className="register-hero">
        <div className="register-hero-inner">
          <Link to="/" className="back-link">
            <ArrowLeft size={15} /> BACK TO HOME
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="register-label">
              <span>✦</span>
              OFFICIAL INTER-COLLEGIATE REGISTRATION
              <span>✦</span>
            </div>

            <h1>
              Join The <span>Journey.</span>
            </h1>

            <p className="register-subtitle">
              Register your college contingent or individual participants for{' '}
              <strong>KARMA × AARAMBH – SAFARNAMA 2027</strong> using the
              dedicated Day 1 and Day 2 registration forms below.
            </p>

            <div className="register-hero-meta">
              <span>
                <CalendarDays size={15} /> 12 – 13 JANUARY 2027
              </span>
              <span>•</span>
              <span>
                <MapPin size={15} /> PVG COLLEGE OF SCIENCE &amp; TECHNOLOGY,
                GHATKOPAR (E)
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* DUAL REGISTRATION PORTAL CARDS */}
      <section className="register-main-section">
        <div className="register-container">
          <div className="dual-portal-grid">
            {/* DAY 1 CARD */}
            <motion.article
              className="day-portal-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
            >
              <div className="day-portal-header">
                <span className="portal-badge">
                  <Sparkles size={14} /> DAY 01 REGISTRATION
                </span>
                <h2>
                  12 January <span>2027</span>
                </h2>
                <p>07 Competitions • Inauguration at 9:00 AM</p>
              </div>

              <ul className="day-portal-list">
                {dayOneList.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={15} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="day-portal-footer">
                <a
                  href={DAY_1_FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="portal-primary-btn"
                >
                  REGISTER FOR DAY 1 <ExternalLink size={16} />
                </a>
              </div>
            </motion.article>

            {/* DAY 2 CARD */}
            <motion.article
              className="day-portal-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.1 }}
            >
              <div className="day-portal-header">
                <span className="portal-badge">
                  <Sparkles size={14} /> DAY 02 REGISTRATION
                </span>
                <h2>
                  13 January <span>2027</span>
                </h2>
                <p>04 Competitions • Starts at 9:30 AM</p>
              </div>

              <ul className="day-portal-list">
                {dayTwoList.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={15} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="day-portal-footer">
                <a
                  href={DAY_2_FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="portal-primary-btn"
                >
                  REGISTER FOR DAY 2 <ExternalLink size={16} />
                </a>
              </div>
            </motion.article>
          </div>

          <div className="dual-portal-links">
            <Link to="/events">
              View Full Schedule <ArrowRight size={14} />
            </Link>
            <Link to="/rules">
              Read Official Rules <ArrowRight size={14} />
            </Link>
            <Link to="/contingent">
              PR Points &amp; CL Contacts <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* HOW TO REGISTER STEPS */}
      <section className="register-steps-section">
        <div className="register-container">
          <div className="register-section-header">
            <span className="register-eyebrow">STEP-BY-STEP GUIDE</span>
            <h2>
              How To <span>Register</span>
            </h2>
          </div>

          <div className="steps-grid">
            {registrationSteps.map((item, idx) => (
              <motion.article
                className="step-card"
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
              >
                <span className="step-number">{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* BEFORE YOU SUBMIT REMINDERS */}
      <section className="register-reminders-section">
        <div className="register-container">
          <div className="reminders-box">
            <div className="reminders-header">
              <ShieldAlert size={22} />
              <div>
                <span>IMPORTANT CHECKLIST</span>
                <h3>Before You Submit</h3>
              </div>
            </div>

            <ul className="reminders-list">
              {keyReminders.map((note, idx) => (
                <li key={idx}>{note}</li>
              ))}
            </ul>

            <div className="reminders-footer">
              <p>
                Need help with Contingent Codes or bulk registrations? Reach out
                to our Contingent Leaders.
              </p>
              <Link to="/contingent" className="reminders-link">
                CONTACT CONTINGENT LEADERS <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Register