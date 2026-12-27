import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowLeft,
  CalendarDays,
  Compass,
  Sparkles,
  Users,
  Award
} from 'lucide-react'
import './About.css'

const festivalPillars = [
  {
    number: '01',
    title: 'Culture & Heritage',
    description:
      'Rooted in the theme SAFARNAMA – A Journey Through India, the festival celebrates the colours, languages, art forms and timeless traditions of our nation.',
    icon: Compass
  },
  {
    number: '02',
    title: 'Youth & Creativity',
    description:
      'From elocution, debate and street play to dance, singing, rangoli and reel making, every stage is built to spotlight original student expression.',
    icon: Sparkles
  },
  {
    number: '03',
    title: 'Unity in Diversity',
    description:
      'Bringing together students and college contingents across two vibrant days to compete, collaborate and create lasting memories.',
    icon: Users
  }
]

function About() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <main className="about-page">
      {/* PAGE HERO */}
      <section className="about-hero">
        <div className="about-hero-inner">
          <Link to="/" className="back-link">
            <ArrowLeft size={15} /> BACK TO HOME
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="about-page-label">
              <span>✦</span>
              THE FESTIVAL STORY
              <span>✦</span>
            </div>

            <h1>
              KARMA <span>×</span> AARAMBH
            </h1>

            <p className="about-hero-theme">SAFARNAMA – A JOURNEY THROUGH INDIA</p>

            <div className="about-hero-tagline">
              “Har Mod Ek Nayi Kahani, Har Manzil Ek Nayi Nishani.”
            </div>

            <div className="about-hero-meta">
              <span>
                <CalendarDays size={15} /> 12 – 13 JANUARY 2027
              </span>
              <span>•</span>
              <span>PUNE VIDYARTHI GRIHA&apos;S COLLEGE OF SCIENCE &amp; TECHNOLOGY</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* STORY SECTION */}
      <section className="story-section">
        <div className="story-container">
          <motion.div
            className="story-grid"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="story-heading-col">
              <span className="story-eyebrow">OUR VISION</span>
              <h2>
                A Celebration of <span>India&apos;s Living Spirit.</span>
              </h2>
              <div className="story-divider" />
            </div>

            <div className="story-text-col">
              <p className="story-lead">
                India is not just a map of states—it is a timeless journey of
                stories, rhythms, flavours, art forms and voices woven together
                across generations.
              </p>
              <p>
                <strong>KARMA × AARAMBH – SAFARNAMA 2027</strong> is an
                inter-collegiate cultural festival designed to capture that very
                essence. Over two unforgettable days, students from across
                colleges gather to express their creativity, challenge their
                perspectives and celebrate the cultural richness of India.
              </p>
              <p>
                Whether through the power of spoken word in <em>Alfaaz</em>,
                the energy of street theatre in <em>Rangmanch Express</em>, the
                grace of <em>Nritya Yatra</em>, or the storytelling lens of{' '}
                <em>Yaadon Ka Safar</em>, every competition is a milestone on
                this shared journey.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FESTIVAL PILLARS */}
      <section className="pillars-section">
        <div className="pillars-container">
          <div className="pillars-heading">
            <div className="about-page-label dark">
              <span>✦</span>
              WHAT DEFINES SAFARNAMA
              <span>✦</span>
            </div>
            <h2>
              Three Pillars of <span>The Journey.</span>
            </h2>
          </div>

          <div className="pillars-grid">
            {festivalPillars.map((pillar, index) => {
              const Icon = pillar.icon
              return (
                <motion.article
                  className="pillar-card"
                  key={pillar.number}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <div className="pillar-top">
                    <span className="pillar-number">{pillar.number}</span>
                    <span className="pillar-icon">
                      <Icon size={22} strokeWidth={1.6} />
                    </span>
                  </div>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.description}</p>
                </motion.article>
              )
            })}
          </div>
        </div>
      </section>

      {/* ORGANISERS SECTION */}
      <section className="organisers-section">
        <div className="organisers-container">
          <div className="organisers-heading">
            <div className="about-page-label">
              <span>✦</span>
              PRESENTED BY
              <span>✦</span>
            </div>
            <h2>
              Pune Vidyarthi Griha&apos;s College of{' '}
              <span>Science &amp; Technology</span>
            </h2>
          </div>

          <div className="organisers-grid">
            <div className="organiser-card">
              <span className="organiser-badge">
                <Award size={18} /> JOINT ORGANISER
              </span>
              <h3>Department of Life Long Learning Extension (DLLE)</h3>
              <p>
                Empowering students through community engagement, leadership,
                social awareness and holistic personal development beyond the
                classroom.
              </p>
            </div>

            <div className="organiser-card">
              <span className="organiser-badge">
                <Sparkles size={18} /> JOINT ORGANISER
              </span>
              <h3>Cultural Committee</h3>
              <p>
                Nurturing artistic expression, stagecraft and campus spirit by
                curating memorable cultural platforms for emerging talent.
              </p>
            </div>
          </div>

          <div className="about-cta-box">
            <div>
              <h3>Ready to be part of SAFARNAMA 2027?</h3>
              <p>
                Explore the Day 1 and Day 2 competitions waiting for you on
                12–13 January 2027.
              </p>
            </div>
            <Link to="/events" className="about-cta-btn">
              EXPLORE EVENTS <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}

export default About