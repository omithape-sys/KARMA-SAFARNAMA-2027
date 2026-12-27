import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Mic2,
  MessagesSquare,
  Utensils,
  Theater,
  Palette,
  Clapperboard,
  Music2,
  Drama,
  Crown,
  CalendarDays,
  Sparkles
} from 'lucide-react'
import './Home.css'

const dayOneEvents = [
  {
    name: 'ALFAAZ',
    category: 'ELOCUTION',
    description: 'Give your thoughts a voice and let your words make an impact.',
    icon: Mic2,
    number: '01'
  },
  {
    name: 'DO RAASTE, EK MANZIL',
    category: 'DEBATE',
    description: 'Two perspectives, powerful arguments and one platform.',
    icon: MessagesSquare,
    number: '02'
  },
  {
    name: 'SWAAD KI MANZIL / TAKRAAV',
    category: 'DISH DECORATION',
    description: 'Bring imagination to the table through creative presentation.',
    icon: Utensils,
    number: '03'
  },
  {
    name: 'MUSHAYIRI MIC',
    category: 'OPEN MIC',
    description: 'A stage for poetry, expression and stories waiting to be heard.',
    icon: Mic2,
    number: '04'
  },
  {
    name: 'RANGMANCH EXPRESS',
    category: 'STREET PLAY',
    description: 'Take your performance to the streets and make every moment count.',
    icon: Theater,
    number: '05'
  },
  {
    name: 'RANGON KA SAFAR',
    category: 'RANGOLI',
    description: 'Turn colours and creativity into an unforgettable expression.',
    icon: Palette,
    number: '06'
  },
  {
    name: 'YAADON KA SAFAR',
    category: 'REEL MAKING',
    description: 'Capture moments and turn them into stories worth remembering.',
    icon: Clapperboard,
    number: '07'
  }
]

const dayTwoEvents = [
  {
    name: 'SURON KA SAFAR',
    category: 'SINGING',
    description: 'Let your voice travel through melodies and musical expressions.',
    icon: Music2,
    number: '01'
  },
  {
    name: 'NRITYA YATRA',
    category: 'DANCE',
    description: 'Celebrate rhythm, movement and the language of dance.',
    icon: Drama,
    number: '02'
  },
  {
    name: 'STYLE KE MUSAFIR',
    category: 'BEST MALE & FEMALE',
    description: 'Walk with confidence and express your unique style.',
    icon: Crown,
    number: '03'
  },
  {
    name: 'YAADON KA SAFAR',
    category: 'REEL MAKING',
    description: 'Capture moments and turn them into stories worth remembering.',
    icon: Clapperboard,
    number: '04'
  }
]

function Home() {
  const [activeDay, setActiveDay] = useState(1)

  const currentEvents = activeDay === 1 ? dayOneEvents : dayTwoEvents

  return (
    <main className="home-page">
      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="hero-decoration hero-decoration-one" />
        <div className="hero-decoration hero-decoration-two" />

        <div className="hero-content">
          <div className="hero-organisers">
            PUNE VIDYARTHI GRIHA&apos;S COLLEGE OF SCIENCE &amp; TECHNOLOGY
          </div>

          <div className="hero-presented">
            DEPARTMENT OF LIFE LONG LEARNING EXTENSION
            <span>&amp;</span>
            CULTURAL COMMITTEE PRESENTS
          </div>

          <div className="hero-divider">
            <span />
            <i>✦</i>
            <span />
          </div>

          <p className="hero-event-name">
            KARMA <span>×</span> AARAMBH
          </p>

          <h1 className="hero-title">
            SAFAR<span>NAMA</span>
          </h1>

          <p className="hero-subtitle">A JOURNEY THROUGH INDIA</p>

          <div className="hero-tagline">
            Har Mod Ek Nayi Kahani,
            <br />
            Har Manzil Ek Nayi Nishani
          </div>

          <div className="hero-date">
            <span>12 – 13 JANUARY 2027</span>
          </div>

          <div className="hero-actions">
            <Link to="/events" className="hero-btn hero-btn-primary">
              EXPLORE THE FEST <ArrowRight size={17} />
            </Link>
            <Link to="/about" className="hero-btn hero-btn-secondary">
              DISCOVER SAFARNAMA
            </Link>
          </div>
        </div>

        <div className="hero-bottom">
          <span>CELEBRATING CULTURE • CREATIVITY • UNITY</span>
          <span>01 / THE JOURNEY BEGINS</span>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="about-section" id="about">
        <div className="about-container">
          <div className="about-label">
            <span>✦</span>
            THE STORY BEGINS
            <span>✦</span>
          </div>

          <h2>
            Every Journey Has
            <br />
            <span>A Story To Tell.</span>
          </h2>

          <div className="about-divider" />

          <p className="about-intro">
            India is not just a destination. It is a collection of stories,
            traditions, colours, languages and celebrations woven together
            across generations.
          </p>

          <p className="about-description">
            SAFARNAMA is an invitation to experience this incredible journey
            through the spirit of culture, creativity and togetherness. From the
            vibrant traditions of our land to the limitless expressions of young
            talent, every moment is a new chapter waiting to unfold.
          </p>

          <div className="about-footer">
            <span>ONE INDIA</span>
            <i>✦</i>
            <span>MANY STORIES</span>
            <i>✦</i>
            <span>ONE JOURNEY</span>
          </div>
        </div>
      </section>

      {/* EVENTS SECTION */}
      <section className="events-section" id="events">
        <div className="events-container">
          <div className="events-heading">
            <div className="about-label">
              <span>✦</span>
              THE FESTIVAL EXPERIENCES
              <span>✦</span>
            </div>

            <h2>
              Two Days.
              <span> Endless Stories.</span>
            </h2>

            <p>
              Every event is a new destination. Discover the competitions,
              performances and creative experiences waiting for you at SAFARNAMA
              2027.
            </p>
          </div>

          {/* DAY SELECTOR */}
          <div className="day-selector">
            <button
              className={`day-button ${activeDay === 1 ? 'active' : ''}`}
              onClick={() => setActiveDay(1)}
            >
              <span className="day-number">01</span>
              <span className="day-info">
                <small>DAY ONE</small>
                <strong>12 JANUARY</strong>
              </span>
            </button>

            <button
              className={`day-button ${activeDay === 2 ? 'active' : ''}`}
              onClick={() => setActiveDay(2)}
            >
              <span className="day-number">02</span>
              <span className="day-info">
                <small>DAY TWO</small>
                <strong>13 JANUARY</strong>
              </span>
            </button>
          </div>

          {/* SELECTED DAY */}
          <div className="selected-day-heading">
            <div>
              <span className="selected-day-label">
                <CalendarDays size={15} />
                JANUARY {activeDay === 1 ? '12' : '13'}, 2027
              </span>
              <h3>
                {activeDay === 1
                  ? 'The Journey Begins'
                  : 'The Journey Continues'}
              </h3>
            </div>

            <span className="event-count">
              {String(currentEvents.length).padStart(2, '0')} EVENTS
            </span>
          </div>

          {/* EVENT CARDS */}
          <div className="events-grid">
            {currentEvents.map((event) => {
              const EventIcon = event.icon
              return (
                <article
                  className="event-card"
                  key={`${activeDay}-${event.number}`}
                >
                  <div className="event-card-top">
                    <span className="event-number">{event.number}</span>
                    <span className="event-icon">
                      <EventIcon size={25} strokeWidth={1.5} />
                    </span>
                  </div>

                  <span className="event-category">{event.category}</span>
                  <h4>{event.name}</h4>
                  <p>{event.description}</p>

                  <div className="event-card-bottom">
                    <span>SAFARNAMA 2027</span>
                    <Sparkles size={16} />
                  </div>
                </article>
              )
            })}
          </div>

          <div className="events-footer">
            <p>
              Your talent deserves a stage. Your story deserves an audience.
            </p>
            <Link to="/events">
              VIEW FULL SCHEDULE &amp; RULES <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Home