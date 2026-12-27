import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  Trophy,
  ShieldCheck,
  Phone,
  Users,
  Award,
  Sparkles
} from 'lucide-react'
import { festivalEvents } from '../data/events'
import './Contingent.css'

const CL_REGISTRATION_URL = 'https://forms.gle/cZfRXcSXbNSct98b8'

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

const contingentGuidelines = [
  {
    title: 'Contingent Code (CC)',
    description:
      'Each participating college will be allotted a unique Contingent Code (CC). This code must be used for identification across all competitions.'
  },
  {
    title: 'Strict Anonymity',
    description:
      'Revealing your college name on stage, on props, or during any event will result in immediate disqualification.'
  },
  {
    title: 'Reporting & College ID',
    description:
      'All contingent members must carry their valid College ID card at all times and report to the venue 30 minutes prior to their event.'
  },
  {
    title: 'Open Participation',
    description:
      'Participation is open to both DLLE and non-DLLE students. Any damage to college property must be compensated by the contingent.'
  }
]

function Contingent() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const dayOneEvents = festivalEvents.filter((e) => e.day === 1)
  const dayTwoEvents = festivalEvents.filter((e) => e.day === 2)

  return (
    <main className="contingent-page">
      {/* PAGE HERO */}
      <section className="contingent-hero">
        <div className="contingent-hero-inner">
          <Link to="/" className="back-link">
            <ArrowLeft size={15} /> BACK TO HOME
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="contingent-label">
              <span>✦</span>
              COLLEGE CONTINGENTS &amp; SCORING
              <span>✦</span>
            </div>

            <h1>
              Contingent <span>Hub.</span>
            </h1>

            <p className="contingent-subtitle">
              Everything Contingent Leaders (CLs) and participating colleges
              need for SAFARNAMA 2027 — PR points breakdown, Contingent Code
              rules, and direct CL contacts.
            </p>
          </motion.div>
        </div>
      </section>

      {/* PR POINTS SUMMARY STRIP */}
      <section className="points-overview-section">
        <div className="contingent-container">
          <div className="points-highlight-grid">
            <div className="points-highlight-card">
              <small>1ST PRIZE</small>
              <strong>1,000</strong>
              <span>PR POINTS</span>
            </div>
            <div className="points-highlight-card">
              <small>2ND PRIZE</small>
              <strong>700</strong>
              <span>PR POINTS</span>
            </div>
            <div className="points-highlight-card">
              <small>3RD PRIZE</small>
              <strong>500</strong>
              <span>PR POINTS</span>
            </div>
            <div className="points-highlight-card">
              <small>PARTICIPATION</small>
              <strong>200</strong>
              <span>PR POINTS</span>
            </div>
          </div>

          {/* DAY 1 PR POINTS TABLE */}
          <div className="pr-table-block">
            <div className="pr-table-header">
              <span className="contingent-eyebrow">
                <Trophy size={15} /> OFFICIAL PR POINTS TABLE
              </span>
              <h2>
                Day 1 – <span>12 January 2027</span>
              </h2>
            </div>

            <div className="pr-table-wrapper">
              <table className="pr-table">
                <thead>
                  <tr>
                    <th>Sr. No.</th>
                    <th>Competition</th>
                    <th>1st Prize</th>
                    <th>2nd Prize</th>
                    <th>3rd Prize</th>
                    <th>Participation</th>
                  </tr>
                </thead>
                <tbody>
                  {dayOneEvents.map((event, idx) => (
                    <tr key={event.id}>
                      <td>{String(idx + 1).padStart(2, '0')}</td>
                      <td>
                        <strong>{event.name}</strong>
                        <small>{event.category}</small>
                      </td>
                      <td>{event.points.first}</td>
                      <td>{event.points.second}</td>
                      <td>{event.points.third}</td>
                      <td>{event.points.participation}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* DAY 2 PR POINTS TABLE */}
          <div className="pr-table-block">
            <div className="pr-table-header">
              <span className="contingent-eyebrow">
                <Trophy size={15} /> OFFICIAL PR POINTS TABLE
              </span>
              <h2>
                Day 2 – <span>13 January 2027</span>
              </h2>
            </div>

            <div className="pr-table-wrapper">
              <table className="pr-table">
                <thead>
                  <tr>
                    <th>Sr. No.</th>
                    <th>Competition</th>
                    <th>1st Prize</th>
                    <th>2nd Prize</th>
                    <th>3rd Prize</th>
                    <th>Participation</th>
                  </tr>
                </thead>
                <tbody>
                  {dayTwoEvents.map((event, idx) => (
                    <tr key={event.id}>
                      <td>{String(idx + 1).padStart(2, '0')}</td>
                      <td>
                        <strong>{event.name}</strong>
                        <small>{event.category}</small>
                      </td>
                      <td>{event.points.first}</td>
                      <td>{event.points.second}</td>
                      <td>{event.points.third}</td>
                      <td>{event.points.participation}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* CONTINGENT GUIDELINES */}
      <section className="contingent-guidelines-section">
        <div className="contingent-container">
          <div className="pr-table-header">
            <span className="contingent-eyebrow">
              <ShieldCheck size={15} /> IMPORTANT FOR CONTINGENTS
            </span>
            <h2>
              Contingent <span>Guidelines</span>
            </h2>
          </div>

          <div className="guidelines-grid">
            {contingentGuidelines.map((item, idx) => (
              <motion.div
                className="guideline-card"
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
              >
                <span className="guideline-num">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTINGENT LEADERS */}
      <section className="cl-section">
        <div className="contingent-container">
          <div className="pr-table-header light">
            <span className="contingent-eyebrow light">
              <Users size={15} /> KARMA × AARAMBH
            </span>
            <h2>
              Contingent <span>Leaders</span>
            </h2>
            <p className="cl-intro">
              For college contingent coordination, Contingent Code (CC)
              allotment, and registration support, reach out to our Contingent
              Leaders.
            </p>
          </div>

          <div className="cl-grid">
            {contingentLeaders.map((leader) => (
              <div className="cl-card" key={leader.name}>
                <span className="cl-badge">
                  <Award size={15} /> {leader.role}
                </span>
                <h3>{leader.name}</h3>
                <a href={`tel:${leader.tel}`} className="cl-phone-btn">
                  <Phone size={15} /> {leader.phone}
                </a>
              </div>
            ))}
          </div>

          <div className="contingent-cta-box">
            <div>
              <span className="cta-tag">
                <Sparkles size={14} /> READY TO COMPETE?
              </span>
              <h3>Register Your College Contingent (CL)</h3>
              <p>
                Submit your college details and register as an official
                Contingent Leader for SAFARNAMA 2027.
              </p>
            </div>
            <a
              href={CL_REGISTRATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="contingent-cta-btn"
            >
              CL REGISTRATION <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Contingent