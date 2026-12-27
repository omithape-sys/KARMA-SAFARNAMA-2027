import {
  Mic2,
  MessagesSquare,
  Utensils,
  Theater,
  Palette,
  Clapperboard,
  Music2,
  Drama,
  Crown,
  type LucideIcon
} from 'lucide-react'

export interface FestivalEvent {
  id: string
  day: 1 | 2
  dayLabel: string
  date: string
  number: string
  name: string
  category: string
  time: string
  venue: string
  description: string
  icon: LucideIcon
  rules: string[]
  points: {
    first: number
    second: number
    third: number
    participation: number
  }
}

const standardPoints = {
  first: 1000,
  second: 700,
  third: 500,
  participation: 200
}

export const festivalEvents: FestivalEvent[] = [
  // DAY 1 – 12 JANUARY 2027
  {
    id: 'day1-alfaaz',
    day: 1,
    dayLabel: 'DAY 1',
    date: '12 JANUARY 2027',
    number: '01',
    name: 'ALFAAZ',
    category: 'ELOCUTION',
    time: '9:30 – 11:00 AM',
    venue: 'Seminar Hall',
    description:
      'Give your thoughts a voice and let your words make an impact.',
    icon: Mic2,
    rules: [
      'Maximum time limit: 4 minutes per participant.',
      'Topics will be based on Indian culture, history, traditions or the given theme.',
      'Offensive, political or inappropriate language is prohibited.',
      'Participants must maintain proper decorum.'
    ],
    points: standardPoints
  },
  {
    id: 'day1-debate',
    day: 1,
    dayLabel: 'DAY 1',
    date: '12 JANUARY 2027',
    number: '02',
    name: 'DO RAASTE, EK MANZIL',
    category: 'DEBATE',
    time: '9:30 – 11:00 AM',
    venue: 'CR-7',
    description: 'Two perspectives, powerful arguments and one platform.',
    icon: MessagesSquare,
    rules: [
      'Two speakers per team: one FOR and one AGAINST.',
      'Speaking time: 2–3 minutes per participant.',
      'A 1-minute rebuttal round will be conducted.',
      'English or Hindi is permitted.',
      'Personal attacks are strictly prohibited.'
    ],
    points: standardPoints
  },
  {
    id: 'day1-dish-decoration',
    day: 1,
    dayLabel: 'DAY 1',
    date: '12 JANUARY 2027',
    number: '03',
    name: 'SWAAD KI MANZIL / TAKRAAV',
    category: 'DISH DECORATION',
    time: '10:00 – 11:30 AM',
    venue: 'Open Square',
    description:
      'Bring imagination to the table through creative presentation.',
    icon: Utensils,
    rules: [
      'Participants must decorate and present a dish creatively.',
      'The dish must be prepared or brought from home.',
      'Participants must arrange their own materials.',
      'Open flames and cooking appliances are not allowed.',
      'Judging will be based on creativity, presentation and hygiene.'
    ],
    points: standardPoints
  },
  {
    id: 'day1-open-mic',
    day: 1,
    dayLabel: 'DAY 1',
    date: '12 JANUARY 2027',
    number: '04',
    name: 'MUSHAYIRI MIC',
    category: 'OPEN MIC',
    time: '11:00 AM – 12:30 PM',
    venue: 'Seminar Hall',
    description:
      'A stage for poetry, expression and stories waiting to be heard.',
    icon: Mic2,
    rules: [
      'Maximum performance duration: 4 minutes.',
      'Only original work is allowed.',
      'Poetry, shayari, storytelling and spoken word are permitted.',
      'Abusive language or personal targeting is prohibited.'
    ],
    points: standardPoints
  },
  {
    id: 'day1-street-play',
    day: 1,
    dayLabel: 'DAY 1',
    date: '12 JANUARY 2027',
    number: '05',
    name: 'RANGMANCH EXPRESS',
    category: 'STREET PLAY',
    time: '12:00 – 1:30 PM',
    venue: 'Open Square',
    description:
      'Take your performance to the streets and make every moment count.',
    icon: Theater,
    rules: [
      'Maximum 10–12 participants per team.',
      'Performance duration: 8–10 minutes.',
      'Open theme.',
      'Vulgarity, political propaganda and hate speech are prohibited.',
      'Teams must arrange their own props and costumes.'
    ],
    points: standardPoints
  },
  {
    id: 'day1-rangoli',
    day: 1,
    dayLabel: 'DAY 1',
    date: '12 JANUARY 2027',
    number: '06',
    name: 'RANGON KA SAFAR',
    category: 'RANGOLI',
    time: '12:30 – 2:00 PM',
    venue: 'Corridor',
    description:
      'Turn colours and creativity into an unforgettable expression.',
    icon: Palette,
    rules: [
      'Theme must be based on Indian culture, traditions and festivals.',
      'Participants must bring their own materials.',
      'Only dry colours and permitted decorative materials are allowed.',
      'Stencils and ready-made designs are prohibited.',
      'Judging will be based on creativity, neatness and colour combination.'
    ],
    points: standardPoints
  },
  {
    id: 'day1-reel-making',
    day: 1,
    dayLabel: 'DAY 1',
    date: '12 JANUARY 2027',
    number: '07',
    name: 'YAADON KA SAFAR',
    category: 'REEL MAKING',
    time: '9:00 AM Onwards',
    venue: 'Campus Wide',
    description:
      'Capture moments and turn them into stories worth remembering.',
    icon: Clapperboard,
    rules: [
      'Reel-making competition will be conducted on both Day 1 and Day 2.',
      'Reel duration: 30 seconds to 1 minute.',
      'The reel must showcase the given theme.',
      'Ready-made templates are prohibited.',
      'Original editing is required.',
      'Offensive content is not allowed.',
      'Day 2 reel submissions must be submitted before 12:00 PM (noon).'
    ],
    points: standardPoints
  },

  // DAY 2 – 13 JANUARY 2027
  {
    id: 'day2-singing',
    day: 2,
    dayLabel: 'DAY 2',
    date: '13 JANUARY 2027',
    number: '01',
    name: 'SURON KA SAFAR',
    category: 'SINGING',
    time: '9:30 – 11:00 AM',
    venue: 'Seminar Hall',
    description:
      'Let your voice travel through melodies and musical expressions.',
    icon: Music2,
    rules: [
      'Maximum performance duration: 4 minutes.',
      'Any music genre is permitted.',
      'Selected music track must be submitted one day prior to the competition.',
      'Vulgar or inappropriate songs are prohibited.'
    ],
    points: standardPoints
  },
  {
    id: 'day2-dance',
    day: 2,
    dayLabel: 'DAY 2',
    date: '13 JANUARY 2027',
    number: '02',
    name: 'NRITYA YATRA',
    category: 'DANCE',
    time: '11:30 AM – 1:00 PM',
    venue: 'Seminar Hall',
    description: 'Celebrate rhythm, movement and the language of dance.',
    icon: Drama,
    rules: [
      'Solo participation only.',
      'Maximum performance duration: 4 minutes.',
      'Music track must be submitted one day prior to the competition.',
      'Any dance style is permitted.',
      'Vulgar songs, gestures or inappropriate costumes are prohibited.'
    ],
    points: standardPoints
  },
  {
    id: 'day2-style-ke-musafir',
    day: 2,
    dayLabel: 'DAY 2',
    date: '13 JANUARY 2027',
    number: '03',
    name: 'STYLE KE MUSAFIR',
    category: 'BEST MALE & FEMALE',
    time: '1:30 – 3:30 PM',
    venue: 'Seminar Hall',
    description: 'Walk with confidence and express your unique style.',
    icon: Crown,
    rules: [
      'Round 1 – Ramp Walk & Self Introduction.',
      'Round 2 – Talent Showcase.',
      'Round 3 – Question & Answer Round.',
      'Maximum four participants from each college.',
      'Talent-round music track must be submitted in advance.',
      'Vulgar songs and inappropriate outfits are prohibited.'
    ],
    points: standardPoints
  },
  {
    id: 'day2-reel-making',
    day: 2,
    dayLabel: 'DAY 2',
    date: '13 JANUARY 2027',
    number: '04',
    name: 'YAADON KA SAFAR',
    category: 'REEL MAKING',
    time: 'Submit before 12:00 PM',
    venue: 'Campus Wide',
    description:
      'Capture moments and turn them into stories worth remembering.',
    icon: Clapperboard,
    rules: [
      'Reel-making competition will be conducted on both Day 1 and Day 2.',
      'Reel duration: 30 seconds to 1 minute.',
      'The reel must showcase the given theme.',
      'Ready-made templates are prohibited.',
      'Original editing is required.',
      'Offensive content is not allowed.',
      'Day 2 reel submissions must be submitted before 12:00 PM (noon).'
    ],
    points: standardPoints
  }
]