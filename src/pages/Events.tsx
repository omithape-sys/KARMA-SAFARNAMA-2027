import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  X,
  Clock,
  MapPin,
  Trophy,
  CalendarDays,
  Sparkles,
  ScrollText
} from 'lucide-react'
import { festivalEvents, type FestivalEvent } from '../data/events'
import './Events.css'

type DayFilter = 'all' | 1 | 2

function Events() {
  const [dayFilter, setDayFilter] = useState<DayFilter>('all')
  const [selectedEvent, setSelectedEvent] = useState<FestivalEvent | null>(null)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedEvent(null)
    }
    if (selectedEvent) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', handleKeyDown)
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [selectedEvent])

  const filteredEvents =
    dayFilter === 'all'
      ? festivalEvents
      : festivalEvents.filter((event) => event.day === dayFilter)

  return (
    <main className="events-page">
      {/* PAGE HERO */}
      <section className="events-page-hero">
        <div className="events-page-hero-inner">
          <Link to="/" className="back-link">
            <ArrowLeft size={15} /> BACK TO HOME
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="events-page-label">
              <span>✦</span>
              OFFICIAL COMPETITIONS &amp; SCHEDULE
              <span>✦</span>
            </div>

            <h1>
              Two Days. <span>Eleven Stages.</span>
            </h1>

            <p className="events-page-subtitle">
              Select any competition below to view official brochure rules,
              timings, campus venues, and PR points for SAFARNAMA 2027.
            </p>
          </motion.div>
        </div>
      </section>

      {/* DIRECTORY SECTION */}
      <section className="events-directory">
        <div className="events-directory-container">
          {/* FILTER TABS */}
          <div className="events-filter-bar">
            <button
              className={`filter-tab ${dayFilter === 'all' ? 'active' : ''}`}
              onClick={() => setDayFilter('all')}
            >
              ALL EVENTS (10)
            </button>
            <button
              className={`filter-tab ${dayFilter === 1 ? 'active' : ''}`}
              onClick={() => setDayFilter(1)}
            >
              DAY 1 • 12 JAN (07)
            </button>
            <button
              className={`filter-tab ${dayFilter === 2 ? 'active' : ''}`}
              onClick={() => setDayFilter(2)}
            >
              DAY 2 • 13 JAN (03)
            </button>
          </div>

          {/* INAUGURATION NOTE */}
          {(dayFilter === 'all' || dayFilter === 1) && (
            <div className="inauguration-banner">
              <div className="inauguration-left">
                <span className="inauguration-tag">
                  <Sparkles size={14} /> DAY 1 OPENING CEREMONY
                </span>
                <h3>Inauguration Ceremony</h3>
              </div>
              <div className="inauguration-meta">
                <span>
                  <CalendarDays size={15} /> 12 January 2027
                </span>
                <span>
                  <Clock size={15} /> 9:00 AM
                </span>
                <span>
                  <MapPin size={15} /> Seminar Hall
                </span>
              </div>
            </div>
          )}

          {/* EDITORIAL CARDS GRID */}
          <div className="events-editorial-grid">
            {filteredEvents.map((event, index) => {
              const Icon = event.icon

              return (
                <motion.article
                  className="editorial-card"
                  key={event.id}
                  onClick={() => setSelectedEvent(event)}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: (index % 3) * 0.06 }}
                >
                  <div className="editorial-card-top">
                    <div className="editorial-badges">
                      <span className="day-pill">{event.dayLabel}</span>
                      <span className="category-pill">{event.category}</span>
                    </div>
                    <span className="editorial-icon">
                      <Icon size={21} strokeWidth={1.6} />
                    </span>
                  </div>

                  <span className="editorial-number">{event.number}</span>
                  <h3>{event.name}</h3>
                  <p className="editorial-desc">{event.description}</p>

                  <div className="editorial-meta">
                    <span>
                      <Clock size={14} /> {event.time}
                    </span>
                    <span>
                      <MapPin size={14} /> {event.venue}
                    </span>
                  </div>

                  <div className="editorial-card-footer">
                    <span>VIEW RULES &amp; DETAILS</span>
                    <ArrowRight size={15} />
                  </div>
                </motion.article>
              )
            })}
          </div>
        </div>
      </section>

      {/* EVENT DETAILS MODAL */}
      <AnimatePresence>
        {selectedEvent && (
          <motion.div
            className="event-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedEvent(null)}
          >
            <motion.div
              className="event-modal"
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.97 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* MODAL HEADER */}
              <div className="event-modal-header">
                <div>
                  <div className="modal-badges">
                    <span>{selectedEvent.dayLabel}</span>
                    <span>•</span>
                    <span>{selectedEvent.date}</span>
                    <span>•</span>
                    <span>{selectedEvent.category}</span>
                  </div>
                  <h2>{selectedEvent.name}</h2>
                </div>

                <button
                  type="button"
                  className="modal-close-btn"
                  onClick={() => setSelectedEvent(null)}
                  aria-label="Close modal"
                >
                  <X size={20} />
                </button>
              </div>

              {/* MODAL BODY */}
              <div className="event-modal-body">
                <p className="modal-description">{selectedEvent.description}</p>

                <div className="modal-info-strip">
                  <div>
                    <small>TIMING</small>
                    <strong>
                      <Clock size={14} /> {selectedEvent.time}
                    </strong>
                  </div>
                  <div>
                    <small>VENUE</small>
                    <strong>
                      <MapPin size={14} /> {selectedEvent.venue}
                    </strong>
                  </div>
                </div>

                {/* PR POINTS */}
                <div className="modal-points-box">
                  <div className="modal-section-title">
                    <Trophy size={15} /> PR POINTS BREAKDOWN
                  </div>
                  <div className="modal-points-grid">
                    <div>
                      <small>1ST PRIZE</small>
                      <strong>{selectedEvent.points.first}</strong>
                    </div>
                    <div>
                      <small>2ND PRIZE</small>
                      <strong>{selectedEvent.points.second}</strong>
                    </div>
                    <div>
                      <small>3RD PRIZE</small>
                      <strong>{selectedEvent.points.third}</strong>
                    </div>
                    <div>
                      <small>PARTICIPATION</small>
                      <strong>{selectedEvent.points.participation}</strong>
                    </div>
                  </div>
                </div>

                {/* OFFICIAL RULES */}
                <div className="modal-rules-box">
                  <div className="modal-section-title">
                    <ScrollText size={15} /> OFFICIAL COMPETITION RULES
                  </div>
                  <ul>
                    {selectedEvent.rules.map((rule, idx) => (
                      <li key={idx}>{rule}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* MODAL FOOTER */}
              <div className="event-modal-footer">
                <button
                  type="button"
                  className="modal-secondary-btn"
                  onClick={() => setSelectedEvent(null)}
                >
                  CLOSE
                </button>
                <Link
                  to="/register"
                  className="modal-primary-btn"
                  onClick={() => setSelectedEvent(null)}
                >
                  REGISTER FOR SAFARNAMA <ArrowRight size={15} />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}

export default Events