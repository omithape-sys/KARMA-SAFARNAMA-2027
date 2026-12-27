import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowLeft,
  ShieldAlert,
  ScrollText,
  ChevronDown,
  ChevronUp,
  CheckCircle2
} from 'lucide-react'
import { festivalEvents } from '../data/events'
import './Rules.css'

const commonRules = [
  'Event participation is open to DLLE and non-DLLE students.',
  'Misbehaviour or use of vulgar language will lead to direct disqualification.',
  'Participants must report to the venue 30 minutes before their event.',
  'Carry your College ID card at all times.',
  'Each college will receive a Contingent Code (CC); this must be used for identification throughout the event.',
  'Revealing the college name will result in immediate disqualification.',
  'Participants are responsible for their personal belongings; the college is not liable for any loss.',
  'Sharp, harmful, or prohibited items are not allowed on campus.',
  'Any damage to college property must be compensated by the contingent.',
  'By registering, participants agree to follow all rules; violation will lead to disqualification.',
  'Rules may be modified or updated as required.'
]

function Rules() {
  const [openEventId, setOpenEventId] = useState<string | null>(
    festivalEvents[0]?.id ?? null
  )

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const toggleEvent = (id: string) => {
    setOpenEventId((prev) => (prev === id ? null : id))
  }

  return (
    <main className="rules-page">
      {/* PAGE HERO */}
      <section className="rules-hero">
        <div className="rules-hero-inner">
          <Link to="/" className="back-link">
            <ArrowLeft size={15} /> BACK TO HOME
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="rules-label">
              <span>✦</span>
              OFFICIAL GUIDELINES
              <span>✦</span>
            </div>

            <h1>
              Rules &amp; <span>Regulations.</span>
            </h1>

            <p className="rules-subtitle">
              All participants and college contingents must strictly follow the
              general festival guidelines and competition-specific rules for
              SAFARNAMA 2027.
            </p>
          </motion.div>
        </div>
      </section>

      {/* COMMON RULES SECTION */}
      <section className="common-rules-section">
        <div className="rules-container">
          <div className="rules-section-header">
            <span className="rules-eyebrow">
              <ShieldAlert size={15} /> GENERAL RULES &amp; REGULATIONS
            </span>
            <h2>
              Common <span>Festival Rules</span>
            </h2>
          </div>

          <div className="common-rules-grid">
            {commonRules.map((rule, index) => (
              <motion.div
                className="common-rule-card"
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: (index % 4) * 0.05 }}
              >
                <span className="rule-index">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <p>{rule}</p>
              </motion.div>
            ))}
          </div>

          <div className="rules-notice-banner">
            <CheckCircle2 size={20} />
            <p>
              <strong>Important:</strong> Each college must use its allotted{' '}
              <strong>Contingent Code (CC)</strong> at all times. Revealing
              your college name during any event will result in immediate
              disqualification.
            </p>
          </div>
        </div>
      </section>

      {/* COMPETITION-WISE RULES SECTION */}
      <section className="event-rules-section">
        <div className="rules-container">
          <div className="rules-section-header">
            <span className="rules-eyebrow">
              <ScrollText size={15} /> EVENT-WISE GUIDELINES
            </span>
            <h2>
              Competition <span>Rules</span>
            </h2>
          </div>

          <div className="rules-accordion">
            {festivalEvents.map((event) => {
              const isOpen = openEventId === event.id

              return (
                <div
                  className={`accordion-item ${isOpen ? 'open' : ''}`}
                  key={event.id}
                >
                  <button
                    type="button"
                    className="accordion-trigger"
                    onClick={() => toggleEvent(event.id)}
                  >
                    <div className="accordion-title-group">
                      <span className="accordion-day">{event.dayLabel}</span>
                      <h3>{event.name}</h3>
                      <span className="accordion-cat">{event.category}</span>
                    </div>
                    <span className="accordion-chevron">
                      {isOpen ? (
                        <ChevronUp size={18} />
                      ) : (
                        <ChevronDown size={18} />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="accordion-content">
                      <div className="accordion-meta">
                        <span>Timing: {event.time}</span>
                        <span>•</span>
                        <span>Venue: {event.venue}</span>
                      </div>
                      <ul>
                        {event.rules.map((rule, idx) => (
                          <li key={idx}>{rule}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </main>
  )
}

export default Rules