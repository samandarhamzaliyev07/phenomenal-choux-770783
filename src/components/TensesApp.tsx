import { useState } from 'react'

type Mode = 'home' | 'learn' | 'quiz'
type QuizState = 'question' | 'correct' | 'wrong'
type LearnSource = 'grid' | 'lesson'

interface Tense {
  id: string
  name: string
  uzbekName: string
  color: string
  accent: string
  formula: string
  usage: string[]
  examples: { sentence: string; translation: string }[]
  signal: string[]
}

const TENSES: Tense[] = [
  {
    id: 'simple-present',
    name: 'Simple Present',
    uzbekName: 'Oddiy hozirgi zamon',
    color: '#1a1a2e',
    accent: '#e8b94f',
    formula: 'Subject + V1 (s/es) + Object',
    usage: [
      'Takrorlanadigan harakatlar (odatlar)',
      'Umumiy haqiqatlar va faktlar',
      "Doimiy holatlar"
    ],
    examples: [
      { sentence: 'She reads books every day.', translation: 'U har kuni kitob o\'qiydi.' },
      { sentence: 'The sun rises in the east.', translation: 'Quyosh sharqdan chiqadi.' },
      { sentence: 'They live in London.', translation: 'Ular Londonda yashaydi.' },
    ],
    signal: ['always', 'usually', 'often', 'sometimes', 'never', 'every day'],
  },
  {
    id: 'present-continuous',
    name: 'Present Continuous',
    uzbekName: 'Hozirgi davom etayotgan zamon',
    color: '#0f3460',
    accent: '#f0a500',
    formula: 'Subject + am/is/are + V-ing + Object',
    usage: [
      'Hozir sodir bo\'layotgan harakatlar',
      'Vaqtinchalik vaziyatlar',
      'Rejalashtirilgan kelajak (yaqin vaqt)',
    ],
    examples: [
      { sentence: 'I am studying English now.', translation: 'Men hozir ingliz tilini o\'rganmoqdaman.' },
      { sentence: 'She is working from home this week.', translation: 'U bu hafta uydan ishlayapti.' },
      { sentence: 'They are leaving tomorrow.', translation: 'Ular ertaga ketishadi.' },
    ],
    signal: ['now', 'at the moment', 'currently', 'this week', 'look!', 'listen!'],
  },
  {
    id: 'present-perfect',
    name: 'Present Perfect',
    uzbekName: 'Hozirgi tugallangan zamon',
    color: '#16213e',
    accent: '#e94560',
    formula: 'Subject + have/has + V3 + Object',
    usage: [
      'Tugatilgan harakatlar (natija hozir muhim)',
      'Hayot tajribalari',
      "Yaqinda yuz bergan hodisalar",
    ],
    examples: [
      { sentence: 'I have visited Paris twice.', translation: 'Men Parijga ikki marta bordim.' },
      { sentence: 'She has just finished her work.', translation: 'U hozirgina ishini tugatdi.' },
      { sentence: 'Have you ever eaten sushi?', translation: 'Siz hech sushi yegan edingizmi?' },
    ],
    signal: ['just', 'already', 'yet', 'ever', 'never', 'since', 'for'],
  },
  {
    id: 'simple-past',
    name: 'Simple Past',
    uzbekName: 'Oddiy o\'tgan zamon',
    color: '#1a1a1a',
    accent: '#78c1f3',
    formula: 'Subject + V2 + Object',
    usage: [
      'O\'tmishda tugallangan harakatlar',
      'Aniq vaqt ko\'rsatilgan o\'tgan hodisalar',
      'Ketma-ket o\'tgan harakatlar',
    ],
    examples: [
      { sentence: 'She watched a movie yesterday.', translation: 'U kecha kino ko\'rdi.' },
      { sentence: 'They visited grandma last week.', translation: 'Ular o\'tgan hafta buvisinikiga bordi.' },
      { sentence: 'He didn\'t come to the party.', translation: 'U ziyofatga kelmadi.' },
    ],
    signal: ['yesterday', 'last week', 'ago', 'in 2010', 'when I was...'],
  },
  {
    id: 'past-continuous',
    name: 'Past Continuous',
    uzbekName: 'O\'tgan davom etgan zamon',
    color: '#2d1b69',
    accent: '#a8edea',
    formula: 'Subject + was/were + V-ing + Object',
    usage: [
      'O\'tmishda davom etgan harakatlar',
      'Boshqa harakat sodir bo\'lganida davom etayotgan harakat',
      'O\'tmishda parallel harakatlar',
    ],
    examples: [
      { sentence: 'I was sleeping when you called.', translation: 'Sen qo\'ng\'iroq qilganingda men uxlayotgan edim.' },
      { sentence: 'They were playing football at 5 pm.', translation: 'Soat 5 da ular futbol o\'ynayotgan edi.' },
      { sentence: 'She was cooking while he was reading.', translation: 'U ovqat pishirayotgan edi, u esa kitob o\'qiyotgan edi.' },
    ],
    signal: ['while', 'when', 'at that moment', 'all day', 'at 5 pm yesterday'],
  },
  {
    id: 'simple-future',
    name: 'Simple Future',
    uzbekName: 'Oddiy kelasi zamon',
    color: '#0d2137',
    accent: '#56cfb2',
    formula: 'Subject + will + V1 + Object',
    usage: [
      'Kelajakdagi qarorlar (o\'z-o\'zidan)',
      'Bashoratlar va taxminlar',
      'Va\'dalar va taklif',
    ],
    examples: [
      { sentence: 'I will call you tomorrow.', translation: 'Men ertaga senga qo\'ng\'iroq qilaman.' },
      { sentence: 'It will rain this evening.', translation: 'Bu kech yomg\'ir yog\'adi.' },
      { sentence: 'She won\'t forget your birthday.', translation: 'U tug\'ilgan kuningizni unutmaydi.' },
    ],
    signal: ['tomorrow', 'next week', 'in the future', 'soon', 'I think', 'probably'],
  },
  {
    id: 'future-continuous',
    name: 'Future Continuous',
    uzbekName: 'Kelasi davom etuvchi zamon',
    color: '#0a2744',
    accent: '#ff9a3c',
    formula: 'Subject + will be + V-ing + Object',
    usage: [
      'Kelajakda aniq vaqtda davom etadigan harakatlar',
      'Parallel kelajak harakatlar',
      'Rejalashtirilgan davom etuvchi faoliyat',
    ],
    examples: [
      { sentence: 'I will be working at 8 pm tonight.', translation: 'Men bu kech soat 8 da ishlab turgan bo\'laman.' },
      { sentence: 'She will be sleeping when you arrive.', translation: 'Sen kelganingda u uxlab turgan bo\'ladi.' },
      { sentence: 'They will be travelling all summer.', translation: 'Ular butun yoz sayohat qilib yurgan bo\'ladi.' },
    ],
    signal: ['at this time tomorrow', 'when you arrive', 'all next week', 'still'],
  },
  {
    id: 'past-perfect',
    name: 'Past Perfect',
    uzbekName: 'O\'tgan tugallangan zamon',
    color: '#1c0a3b',
    accent: '#f7971e',
    formula: 'Subject + had + V3 + Object',
    usage: [
      'O\'tmishdagi boshqa harakatdan oldin tugallangan harakat',
      'O\'tgan vaqtga qadar davom etgan holatlar',
      'Shartli gaplar (3-tur)',
    ],
    examples: [
      { sentence: 'She had left before I arrived.', translation: 'Men kelishimdan oldin u ketib bo\'lgan edi.' },
      { sentence: 'They had never seen snow before that day.', translation: 'O\'sha kunga qadar ular hech qor ko\'rmagan edi.' },
      { sentence: 'He had finished the exam when I started.', translation: 'Men boshlaganimda u imtihonni tugatib bo\'lgan edi.' },
    ],
    signal: ['before', 'after', 'already', 'by the time', 'when', 'never before'],
  },
]

interface QuizQuestion {
  question: string
  options: string[]
  answer: string
  tenseId: string
  explanation: string
}

function generateQuiz(): QuizQuestion[] {
  return [
    {
      question: 'She ___ (read) books every morning.',
      options: ['is reading', 'reads', 'read', 'will read'],
      answer: 'reads',
      tenseId: 'simple-present',
      explanation: 'Har kuni takrorlanadigan harakat — Simple Present ishlatiladi.',
    },
    {
      question: 'I ___ (study) right now, please don\'t disturb me.',
      options: ['study', 'am studying', 'studied', 'have studied'],
      answer: 'am studying',
      tenseId: 'present-continuous',
      explanation: '"Right now" — hozir sodir bo\'layotgan harakat — Present Continuous ishlatiladi.',
    },
    {
      question: 'He ___ (finish) his homework already.',
      options: ['finishes', 'finished', 'has finished', 'had finished'],
      answer: 'has finished',
      tenseId: 'present-perfect',
      explanation: '"Already" — natijasi hozir muhim — Present Perfect ishlatiladi.',
    },
    {
      question: 'They ___ (visit) Paris last summer.',
      options: ['visit', 'are visiting', 'visited', 'have visited'],
      answer: 'visited',
      tenseId: 'simple-past',
      explanation: '"Last summer" — aniq o\'tgan vaqt — Simple Past ishlatiladi.',
    },
    {
      question: 'She ___ (cook) when the phone rang.',
      options: ['cooks', 'was cooking', 'cooked', 'has cooked'],
      answer: 'was cooking',
      tenseId: 'past-continuous',
      explanation: '"When" + bir vaqtning o\'zida davom etgan harakat — Past Continuous ishlatiladi.',
    },
    {
      question: 'I think it ___ (rain) tomorrow.',
      options: ['rains', 'is raining', 'rained', 'will rain'],
      answer: 'will rain',
      tenseId: 'simple-future',
      explanation: '"Tomorrow" + bashorat — Simple Future (will) ishlatiladi.',
    },
    {
      question: 'By 9 PM, I ___ (work) for 5 hours.',
      options: ['work', 'will be working', 'worked', 'have worked'],
      answer: 'will be working',
      tenseId: 'future-continuous',
      explanation: 'Kelajakda aniq vaqtda davom etadigan harakat — Future Continuous ishlatiladi.',
    },
    {
      question: 'When I arrived, she ___ (already, leave).',
      options: ['already left', 'has already left', 'had already left', 'was already leaving'],
      answer: 'had already left',
      tenseId: 'past-perfect',
      explanation: '"When I arrived" — mening kelishimdan OLDIN tugallangan harakat — Past Perfect ishlatiladi.',
    },
  ]
}

export default function TensesApp() {
  const [mode, setMode] = useState<Mode>('home')
  const [selectedTense, setSelectedTense] = useState<Tense | null>(null)
  const [learnSource, setLearnSource] = useState<LearnSource>('grid')
  const [lessonIndex, setLessonIndex] = useState(0)
  const [quizQuestions] = useState<QuizQuestion[]>(generateQuiz())
  const [quizIndex, setQuizIndex] = useState(0)
  const [quizState, setQuizState] = useState<QuizState>('question')
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null)
  const [score, setScore] = useState(0)
  const [quizDone, setQuizDone] = useState(false)
  const [showHint, setShowHint] = useState(false)

  function startLearn(tense: Tense) {
    setSelectedTense(tense)
    setLearnSource('grid')
    setMode('learn')
  }

  function startLesson() {
    setLessonIndex(0)
    setSelectedTense(TENSES[0])
    setLearnSource('lesson')
    setMode('learn')
  }

  function lessonNext() {
    const next = lessonIndex + 1
    if (next >= TENSES.length) {
      startQuiz()
    } else {
      setLessonIndex(next)
      setSelectedTense(TENSES[next])
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  function lessonPrev() {
    const prev = lessonIndex - 1
    if (prev >= 0) {
      setLessonIndex(prev)
      setSelectedTense(TENSES[prev])
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  function startQuiz() {
    setQuizIndex(0)
    setQuizState('question')
    setSelectedAnswer(null)
    setScore(0)
    setQuizDone(false)
    setShowHint(false)
    setMode('quiz')
  }

  function handleAnswer(option: string) {
    if (quizState !== 'question') return
    setSelectedAnswer(option)
    if (option === quizQuestions[quizIndex].answer) {
      setQuizState('correct')
      setScore((s) => s + 1)
    } else {
      setQuizState('wrong')
    }
  }

  function nextQuestion() {
    if (quizIndex + 1 >= quizQuestions.length) {
      setQuizDone(true)
    } else {
      setQuizIndex((i) => i + 1)
      setQuizState('question')
      setSelectedAnswer(null)
      setShowHint(false)
    }
  }

  const q = quizQuestions[quizIndex]
  const tenseForQ = TENSES.find((t) => t.id === q?.tenseId)

  return (
    <div className="app-shell">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=DM+Sans:wght@300;400;500;600&family=DM+Mono:wght@400;500&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .app-shell {
          min-height: 100vh;
          background: #0c0c14;
          color: #e8e4d8;
          font-family: 'DM Sans', sans-serif;
          position: relative;
          overflow-x: hidden;
        }

        .grain-overlay {
          position: fixed;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
          pointer-events: none;
          z-index: 9999;
          opacity: 0.4;
        }

        /* ─── NAV ──────────────────────────────────── */
        .top-nav {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1.5rem 2.5rem;
          border-bottom: 1px solid rgba(232,185,79,0.15);
          position: sticky;
          top: 0;
          background: rgba(12,12,20,0.92);
          backdrop-filter: blur(12px);
          z-index: 100;
        }

        .brand {
          font-family: 'Playfair Display', serif;
          font-size: 1.4rem;
          font-weight: 900;
          letter-spacing: -0.02em;
          color: #e8b94f;
        }

        .brand span {
          color: #e8e4d8;
          font-style: italic;
          font-weight: 700;
        }

        .nav-actions {
          display: flex;
          gap: 0.75rem;
        }

        .btn-ghost {
          background: transparent;
          border: 1px solid rgba(232,185,79,0.3);
          color: #e8b94f;
          padding: 0.5rem 1.25rem;
          border-radius: 100px;
          cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.85rem;
          font-weight: 500;
          letter-spacing: 0.03em;
          transition: all 0.2s ease;
        }

        .btn-ghost:hover {
          background: rgba(232,185,79,0.1);
          border-color: #e8b94f;
        }

        .btn-primary {
          background: #e8b94f;
          border: none;
          color: #0c0c14;
          padding: 0.5rem 1.25rem;
          border-radius: 100px;
          cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.85rem;
          font-weight: 600;
          letter-spacing: 0.03em;
          transition: all 0.2s ease;
        }

        .btn-primary:hover {
          background: #f5cc72;
          transform: translateY(-1px);
          box-shadow: 0 4px 20px rgba(232,185,79,0.3);
        }

        /* ─── HOME ─────────────────────────────────── */
        .hero {
          text-align: center;
          padding: 6rem 2rem 4rem;
          position: relative;
        }

        .hero::before {
          content: '';
          position: absolute;
          top: 0; left: 50%;
          transform: translateX(-50%);
          width: 600px;
          height: 400px;
          background: radial-gradient(ellipse, rgba(232,185,79,0.08) 0%, transparent 70%);
          pointer-events: none;
        }

        .hero-eyebrow {
          display: inline-block;
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #e8b94f;
          margin-bottom: 1.5rem;
          padding: 0.4rem 1rem;
          border: 1px solid rgba(232,185,79,0.3);
          border-radius: 100px;
        }

        .hero-title {
          font-family: 'Playfair Display', serif;
          font-size: clamp(2.8rem, 7vw, 5.5rem);
          font-weight: 900;
          line-height: 1.05;
          letter-spacing: -0.03em;
          color: #e8e4d8;
          margin-bottom: 1.5rem;
        }

        .hero-title em {
          color: #e8b94f;
          font-style: italic;
        }

        .hero-sub {
          font-size: 1.1rem;
          color: rgba(232,228,216,0.6);
          max-width: 500px;
          margin: 0 auto 3rem;
          line-height: 1.7;
          font-weight: 300;
        }

        .hero-cta {
          display: inline-flex;
          align-items: center;
          gap: 0.75rem;
          background: #e8b94f;
          color: #0c0c14;
          border: none;
          padding: 1rem 2.5rem;
          border-radius: 100px;
          cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          font-size: 1rem;
          font-weight: 700;
          letter-spacing: 0.02em;
          transition: all 0.25s ease;
          box-shadow: 0 0 0 0 rgba(232,185,79,0.4);
        }

        .hero-cta:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 32px rgba(232,185,79,0.35);
        }

        .stats-row {
          display: flex;
          justify-content: center;
          gap: 3rem;
          padding: 2rem 2rem 3rem;
        }

        .stat {
          text-align: center;
        }

        .stat-num {
          font-family: 'Playfair Display', serif;
          font-size: 2.2rem;
          font-weight: 900;
          color: #e8b94f;
        }

        .stat-label {
          font-size: 0.78rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: rgba(232,228,216,0.45);
          margin-top: 0.25rem;
        }

        /* ─── GRID ─────────────────────────────────── */
        .section-title {
          font-family: 'Playfair Display', serif;
          font-size: 1.8rem;
          font-weight: 700;
          color: #e8e4d8;
          padding: 0 2.5rem;
          margin-bottom: 1.5rem;
        }

        .section-title span {
          color: #e8b94f;
          font-style: italic;
        }

        .tenses-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 1.25rem;
          padding: 0 2.5rem 4rem;
        }

        .tense-card {
          border-radius: 16px;
          padding: 1.75rem;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
          position: relative;
          overflow: hidden;
          border: 1px solid rgba(255,255,255,0.06);
          background: #161622;
        }

        .tense-card::before {
          content: '';
          position: absolute;
          top: 0; right: 0;
          width: 120px; height: 120px;
          border-radius: 50%;
          opacity: 0.07;
          transform: translate(30%, -30%);
          transition: opacity 0.3s;
        }

        .tense-card:hover {
          transform: translateY(-4px) scale(1.01);
          border-color: rgba(255,255,255,0.12);
          box-shadow: 0 16px 48px rgba(0,0,0,0.4);
        }

        .tense-card:hover::before {
          opacity: 0.14;
        }

        .card-badge {
          display: inline-block;
          font-size: 0.68rem;
          font-weight: 600;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          padding: 0.3rem 0.8rem;
          border-radius: 100px;
          margin-bottom: 1rem;
        }

        .card-name {
          font-family: 'Playfair Display', serif;
          font-size: 1.4rem;
          font-weight: 700;
          color: #e8e4d8;
          margin-bottom: 0.4rem;
          line-height: 1.2;
        }

        .card-uzbek {
          font-size: 0.82rem;
          color: rgba(232,228,216,0.45);
          margin-bottom: 1.25rem;
          font-weight: 300;
        }

        .card-formula {
          font-family: 'DM Mono', monospace;
          font-size: 0.78rem;
          padding: 0.6rem 0.9rem;
          border-radius: 8px;
          background: rgba(0,0,0,0.3);
          color: rgba(232,228,216,0.8);
          margin-bottom: 1rem;
          word-break: break-all;
        }

        .card-signals {
          display: flex;
          flex-wrap: wrap;
          gap: 0.4rem;
        }

        .signal-pill {
          font-size: 0.72rem;
          padding: 0.2rem 0.65rem;
          border-radius: 100px;
          background: rgba(255,255,255,0.06);
          color: rgba(232,228,216,0.55);
          font-style: italic;
        }

        /* ─── LEARN VIEW ───────────────────────────── */
        .learn-view {
          max-width: 780px;
          margin: 0 auto;
          padding: 3rem 2rem 5rem;
        }

        .back-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: transparent;
          border: none;
          color: rgba(232,228,216,0.5);
          cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.85rem;
          margin-bottom: 2.5rem;
          padding: 0;
          transition: color 0.2s;
        }

        .back-btn:hover { color: #e8e4d8; }

        .learn-header {
          margin-bottom: 3rem;
        }

        .learn-badge {
          display: inline-block;
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          padding: 0.35rem 0.9rem;
          border-radius: 100px;
          margin-bottom: 1rem;
        }

        .learn-title {
          font-family: 'Playfair Display', serif;
          font-size: clamp(2rem, 5vw, 3.5rem);
          font-weight: 900;
          line-height: 1.1;
          color: #e8e4d8;
          margin-bottom: 0.5rem;
        }

        .learn-uzbek {
          font-size: 1rem;
          color: rgba(232,228,216,0.4);
          font-style: italic;
          font-weight: 300;
        }

        .formula-block {
          background: #161622;
          border-radius: 16px;
          padding: 1.75rem;
          margin-bottom: 2rem;
          border: 1px solid rgba(255,255,255,0.06);
        }

        .formula-label {
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: rgba(232,228,216,0.4);
          margin-bottom: 0.75rem;
        }

        .formula-text {
          font-family: 'DM Mono', monospace;
          font-size: 1.05rem;
          color: #e8e4d8;
        }

        .section-block {
          margin-bottom: 2rem;
        }

        .section-block h3 {
          font-family: 'Playfair Display', serif;
          font-size: 1.1rem;
          font-weight: 700;
          color: #e8e4d8;
          margin-bottom: 1rem;
        }

        .usage-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
        }

        .usage-list li {
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
          font-size: 0.92rem;
          color: rgba(232,228,216,0.75);
          line-height: 1.5;
        }

        .usage-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          flex-shrink: 0;
          margin-top: 0.5rem;
        }

        .example-cards {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .example-card {
          background: #161622;
          border-radius: 12px;
          padding: 1.25rem 1.5rem;
          border: 1px solid rgba(255,255,255,0.06);
        }

        .example-sentence {
          font-size: 1.05rem;
          font-weight: 500;
          color: #e8e4d8;
          margin-bottom: 0.4rem;
        }

        .example-translation {
          font-size: 0.85rem;
          color: rgba(232,228,216,0.45);
          font-style: italic;
        }

        .signals-section {
          background: #161622;
          border-radius: 12px;
          padding: 1.25rem 1.5rem;
          border: 1px solid rgba(255,255,255,0.06);
        }

        .signals-title {
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: rgba(232,228,216,0.4);
          margin-bottom: 0.75rem;
        }

        .signals-pills {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .signal-tag {
          font-size: 0.82rem;
          padding: 0.35rem 0.85rem;
          border-radius: 100px;
          font-style: italic;
          font-weight: 500;
        }

        /* ─── QUIZ ─────────────────────────────────── */
        .quiz-view {
          max-width: 680px;
          margin: 0 auto;
          padding: 3rem 2rem 5rem;
        }

        .quiz-progress {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 3rem;
        }

        .progress-bar-track {
          flex: 1;
          height: 4px;
          background: rgba(255,255,255,0.08);
          border-radius: 100px;
          overflow: hidden;
        }

        .progress-bar-fill {
          height: 100%;
          background: #e8b94f;
          border-radius: 100px;
          transition: width 0.4s ease;
        }

        .progress-label {
          font-size: 0.78rem;
          color: rgba(232,228,216,0.4);
          white-space: nowrap;
        }

        .quiz-tense-badge {
          display: inline-block;
          font-size: 0.7rem;
          font-weight: 600;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          padding: 0.3rem 0.8rem;
          border-radius: 100px;
          margin-bottom: 1.5rem;
        }

        .quiz-question {
          font-family: 'Playfair Display', serif;
          font-size: clamp(1.4rem, 4vw, 2.2rem);
          font-weight: 700;
          color: #e8e4d8;
          line-height: 1.35;
          margin-bottom: 2.5rem;
        }

        .quiz-question em {
          color: #e8b94f;
          border-bottom: 2px solid rgba(232,185,79,0.4);
          font-style: normal;
          padding-bottom: 2px;
        }

        .options-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0.75rem;
          margin-bottom: 1.5rem;
        }

        .option-btn {
          background: #161622;
          border: 1px solid rgba(255,255,255,0.08);
          color: #e8e4d8;
          padding: 1rem 1.25rem;
          border-radius: 12px;
          cursor: pointer;
          font-family: 'DM Mono', monospace;
          font-size: 0.9rem;
          text-align: left;
          transition: all 0.2s ease;
          line-height: 1.4;
        }

        .option-btn:hover:not(:disabled) {
          background: #1e1e30;
          border-color: rgba(232,185,79,0.3);
          transform: translateY(-1px);
        }

        .option-btn.correct {
          background: rgba(86,207,178,0.15);
          border-color: #56cfb2;
          color: #56cfb2;
        }

        .option-btn.wrong {
          background: rgba(233,69,96,0.12);
          border-color: #e94560;
          color: #e94560;
        }

        .option-btn.reveal {
          background: rgba(86,207,178,0.08);
          border-color: rgba(86,207,178,0.3);
          color: rgba(86,207,178,0.7);
        }

        .option-btn:disabled { cursor: default; }

        .feedback-box {
          background: #161622;
          border-radius: 12px;
          padding: 1.25rem 1.5rem;
          margin-bottom: 1.5rem;
          border: 1px solid rgba(255,255,255,0.06);
          animation: slideUp 0.3s ease;
        }

        @keyframes slideUp {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .feedback-status {
          font-size: 0.78rem;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          margin-bottom: 0.5rem;
        }

        .feedback-status.ok { color: #56cfb2; }
        .feedback-status.err { color: #e94560; }

        .feedback-text {
          font-size: 0.9rem;
          color: rgba(232,228,216,0.65);
          line-height: 1.5;
        }

        .next-btn {
          width: 100%;
          background: #e8b94f;
          border: none;
          color: #0c0c14;
          padding: 1rem;
          border-radius: 12px;
          cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          font-size: 1rem;
          font-weight: 700;
          transition: all 0.2s ease;
        }

        .next-btn:hover {
          background: #f5cc72;
          transform: translateY(-1px);
          box-shadow: 0 6px 24px rgba(232,185,79,0.3);
        }

        /* ─── HINT ─────────────────────────────────── */
        .hint-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          background: transparent;
          border: 1px solid rgba(232,185,79,0.25);
          color: rgba(232,185,79,0.7);
          padding: 0.45rem 1rem;
          border-radius: 100px;
          cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.8rem;
          font-weight: 500;
          margin-bottom: 1.25rem;
          transition: all 0.2s;
        }

        .hint-btn:hover {
          border-color: #e8b94f;
          color: #e8b94f;
          background: rgba(232,185,79,0.06);
        }

        .hint-box {
          background: rgba(232,185,79,0.05);
          border: 1px solid rgba(232,185,79,0.2);
          border-radius: 12px;
          padding: 1.25rem 1.5rem;
          margin-bottom: 1.5rem;
          animation: slideUp 0.25s ease;
        }

        .hint-box-label {
          font-size: 0.68rem;
          font-weight: 600;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: #e8b94f;
          margin-bottom: 0.9rem;
        }

        .hint-row {
          display: flex;
          gap: 0.6rem;
          margin-bottom: 0.5rem;
          font-size: 0.88rem;
          line-height: 1.5;
          align-items: flex-start;
        }

        .hint-key {
          color: rgba(232,228,216,0.45);
          min-width: 72px;
          font-size: 0.78rem;
          padding-top: 1px;
          flex-shrink: 0;
        }

        .hint-val {
          color: rgba(232,228,216,0.85);
        }

        .hint-mono {
          font-family: 'DM Mono', monospace;
          font-size: 0.82rem;
          color: #e8b94f;
        }

        .hint-signals {
          display: flex;
          flex-wrap: wrap;
          gap: 0.4rem;
          margin-top: 0.75rem;
        }

        /* ─── DONE ─────────────────────────────────── */
        .done-view {
          text-align: center;
          padding: 5rem 2rem;
        }

        .done-score {
          font-family: 'Playfair Display', serif;
          font-size: 6rem;
          font-weight: 900;
          color: #e8b94f;
          line-height: 1;
          margin-bottom: 1rem;
        }

        .done-title {
          font-family: 'Playfair Display', serif;
          font-size: 2rem;
          font-weight: 700;
          color: #e8e4d8;
          margin-bottom: 0.75rem;
        }

        .done-sub {
          color: rgba(232,228,216,0.5);
          margin-bottom: 2.5rem;
          font-size: 0.95rem;
        }

        .done-actions {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
        }

        @media (max-width: 640px) {
          .top-nav { padding: 1rem 1.25rem; }
          .hero { padding: 4rem 1.25rem 2rem; }
          .tenses-grid { grid-template-columns: 1fr; padding: 0 1.25rem 3rem; }
          .section-title { padding: 0 1.25rem; }
          .stats-row { gap: 1.5rem; }
          .learn-view, .quiz-view { padding: 2rem 1.25rem 4rem; }
          .options-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      <div className="grain-overlay" aria-hidden="true" />

      {/* NAV */}
      <nav className="top-nav">
        <div className="brand">
          Tense<span>Master</span>
        </div>
        <div className="nav-actions">
          {mode !== 'home' && (
            <button className="btn-ghost" onClick={() => setMode('home')}>
              ← Bosh sahifa
            </button>
          )}
          {mode === 'home' && (
            <button className="btn-primary" onClick={startLesson}>
              Darsni boshlash
            </button>
          )}
        </div>
      </nav>

      {/* HOME */}
      {mode === 'home' && (
        <>
          <section className="hero">
            <div className="hero-eyebrow">Ingliz tili grammatikasi</div>
            <h1 className="hero-title">
              Zamonlarni <em>tez</em> va<br />oson o'rganing
            </h1>
            <p className="hero-sub">
              8 ta asosiy ingliz tili zamonini formula, misollar va interaktiv quiz yordamida o'rganing. Hech qanday murakkablik yo'q.
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button className="hero-cta" onClick={startLesson}>
                Darsni boshlash
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M3 2.5a.5.5 0 01.5-.5h9a.5.5 0 010 1h-9a.5.5 0 01-.5-.5zm0 4a.5.5 0 01.5-.5h9a.5.5 0 010 1h-9A.5.5 0 013 6.5zm0 4a.5.5 0 01.5-.5h9a.5.5 0 010 1h-9a.5.5 0 01-.5-.5z"/>
                </svg>
              </button>
              <button
                className="hero-cta"
                onClick={startQuiz}
                style={{ background: 'transparent', border: '1px solid rgba(232,185,79,0.4)', color: '#e8b94f' }}
              >
                Faqat Quiz
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M8 0a8 8 0 110 16A8 8 0 018 0zm0 1.5a6.5 6.5 0 100 13 6.5 6.5 0 000-13zM8 4a.75.75 0 01.75.75v3.5a.75.75 0 01-1.5 0v-3.5A.75.75 0 018 4zm0 8a1 1 0 110-2 1 1 0 010 2z"/>
                </svg>
              </button>
            </div>
          </section>

          <div className="stats-row">
            <div className="stat">
              <div className="stat-num">8</div>
              <div className="stat-label">Zamon</div>
            </div>
            <div className="stat">
              <div className="stat-num">24</div>
              <div className="stat-label">Misol</div>
            </div>
            <div className="stat">
              <div className="stat-num">8</div>
              <div className="stat-label">Quiz savollari</div>
            </div>
          </div>

          <h2 className="section-title">
            Barcha <span>zamonlar</span>
          </h2>
          <div className="tenses-grid">
            {TENSES.map((tense) => (
              <div
                key={tense.id}
                className="tense-card"
                onClick={() => startLearn(tense)}
                style={{ cursor: 'pointer' }}
              >
                <style>{`.tense-card[data-id="${tense.id}"]::before { background: ${tense.accent}; }`}</style>
                <div
                  className="card-badge"
                  style={{ background: `${tense.accent}20`, color: tense.accent }}
                >
                  {tense.id.includes('present') ? 'Hozirgi' : tense.id.includes('past') ? "O'tgan" : 'Kelasi'}
                </div>
                <div className="card-name">{tense.name}</div>
                <div className="card-uzbek">{tense.uzbekName}</div>
                <div className="card-formula">{tense.formula}</div>
                <div className="card-signals">
                  {tense.signal.slice(0, 4).map((s) => (
                    <span key={s} className="signal-pill">{s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* LEARN */}
      {mode === 'learn' && selectedTense && (
        <div className="learn-view">
          <button className="back-btn" onClick={() => setMode('home')}>
            ← Orqaga
          </button>

          {learnSource === 'lesson' && (
            <div className="quiz-progress" style={{ marginBottom: '2rem' }}>
              <div className="progress-bar-track">
                <div
                  className="progress-bar-fill"
                  style={{ width: `${((lessonIndex + 1) / TENSES.length) * 100}%` }}
                />
              </div>
              <div className="progress-label">
                {lessonIndex + 1} / {TENSES.length}
              </div>
            </div>
          )}

          <div className="learn-header">
            <div
              className="learn-badge"
              style={{
                background: `${selectedTense.accent}20`,
                color: selectedTense.accent,
              }}
            >
              {selectedTense.uzbekName}
            </div>
            <h1 className="learn-title">{selectedTense.name}</h1>
          </div>

          <div className="formula-block">
            <div className="formula-label">Formula</div>
            <div className="formula-text">{selectedTense.formula}</div>
          </div>

          <div className="section-block">
            <h3>Qachon ishlatiladi?</h3>
            <ul className="usage-list">
              {selectedTense.usage.map((u, i) => (
                <li key={i}>
                  <span
                    className="usage-dot"
                    style={{ background: selectedTense.accent }}
                  />
                  {u}
                </li>
              ))}
            </ul>
          </div>

          <div className="section-block">
            <h3>Misollar</h3>
            <div className="example-cards">
              {selectedTense.examples.map((ex, i) => (
                <div className="example-card" key={i}>
                  <div className="example-sentence">{ex.sentence}</div>
                  <div className="example-translation">{ex.translation}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="section-block">
            <div className="signals-section">
              <div className="signals-title">Signal so'zlar</div>
              <div className="signals-pills">
                {selectedTense.signal.map((s) => (
                  <span
                    key={s}
                    className="signal-tag"
                    style={{
                      background: `${selectedTense.accent}15`,
                      color: selectedTense.accent,
                    }}
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {learnSource === 'lesson' ? (
            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem' }}>
              {lessonIndex > 0 && (
                <button className="btn-ghost" onClick={lessonPrev}>
                  ← Oldingi
                </button>
              )}
              <button className="btn-primary" style={{ flex: 1 }} onClick={lessonNext}>
                {lessonIndex + 1 < TENSES.length
                  ? `Keyingi: ${TENSES[lessonIndex + 1].name} →`
                  : 'Quiz boshlash →'}
              </button>
            </div>
          ) : (
            <button className="btn-primary" style={{ marginTop: '1rem' }} onClick={startQuiz}>
              Quiz boshlash →
            </button>
          )}
        </div>
      )}

      {/* QUIZ */}
      {mode === 'quiz' && !quizDone && (
        <div className="quiz-view">
          <button className="back-btn" onClick={() => setMode('home')}>
            ← Orqaga
          </button>

          <div className="quiz-progress">
            <div className="progress-bar-track">
              <div
                className="progress-bar-fill"
                style={{ width: `${((quizIndex) / quizQuestions.length) * 100}%` }}
              />
            </div>
            <div className="progress-label">
              {quizIndex + 1} / {quizQuestions.length}
            </div>
          </div>

          {tenseForQ && (
            <div
              className="quiz-tense-badge"
              style={{
                background: `${tenseForQ.accent}20`,
                color: tenseForQ.accent,
              }}
            >
              {tenseForQ.name}
            </div>
          )}

          <div className="quiz-question">
            {q.question.replace(/___/, '<em>___</em>').split(/<em>|<\/em>/).map((part, i) =>
              i === 1 ? <em key={i}>{part}</em> : part
            )}
          </div>

          {quizState === 'question' && (
            <button className="hint-btn" onClick={() => setShowHint((h) => !h)}>
              {showHint ? '↑ Yashirish' : '💡 Tushuntirish ko\'rsat'}
            </button>
          )}

          {showHint && tenseForQ && (
            <div className="hint-box">
              <div className="hint-box-label">O'qituvchi uchun tushuntirish</div>
              <div className="hint-row">
                <span className="hint-key">Zamon:</span>
                <span className="hint-val">{tenseForQ.name} — {tenseForQ.uzbekName}</span>
              </div>
              <div className="hint-row">
                <span className="hint-key">Formula:</span>
                <span className="hint-val hint-mono">{tenseForQ.formula}</span>
              </div>
              <div className="hint-row">
                <span className="hint-key">Qoidasi:</span>
                <span className="hint-val">{q.explanation}</span>
              </div>
              <div className="hint-signals">
                {tenseForQ.signal.slice(0, 5).map((s) => (
                  <span
                    key={s}
                    className="signal-tag"
                    style={{ background: `${tenseForQ.accent}18`, color: tenseForQ.accent }}
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="options-grid">
            {q.options.map((opt) => {
              let cls = 'option-btn'
              if (quizState !== 'question') {
                if (opt === q.answer) cls += ' correct'
                else if (opt === selectedAnswer && opt !== q.answer) cls += ' wrong'
              }
              return (
                <button
                  key={opt}
                  className={cls}
                  disabled={quizState !== 'question'}
                  onClick={() => handleAnswer(opt)}
                >
                  {opt}
                </button>
              )
            })}
          </div>

          {quizState !== 'question' && (
            <>
              <div className="feedback-box">
                <div className={`feedback-status ${quizState === 'correct' ? 'ok' : 'err'}`}>
                  {quizState === 'correct' ? 'To\'g\'ri!' : 'Noto\'g\'ri'}
                </div>
                <div className="feedback-text">{q.explanation}</div>
                {quizState === 'wrong' && (
                  <div className="feedback-text" style={{ marginTop: '0.4rem', color: '#56cfb2' }}>
                    To'g'ri javob: <strong>{q.answer}</strong>
                  </div>
                )}
              </div>
              <button className="next-btn" onClick={nextQuestion}>
                {quizIndex + 1 < quizQuestions.length ? 'Keyingisi →' : 'Natijani ko\'rish'}
              </button>
            </>
          )}
        </div>
      )}

      {/* DONE */}
      {mode === 'quiz' && quizDone && (
        <div className="done-view">
          <div className="done-score">
            {score}/{quizQuestions.length}
          </div>
          <div className="done-title">
            {score === quizQuestions.length
              ? 'Ajoyib! Siz hammasini bildingiz!'
              : score >= quizQuestions.length * 0.7
              ? 'Yaxshi natija! Davom eting!'
              : "Ko'proq mashq qiling!"}
          </div>
          <div className="done-sub">
            {quizQuestions.length} ta savoldan {score} tasiga to'g'ri javob berdingiz.
          </div>
          <div className="done-actions">
            <button className="btn-ghost" onClick={() => setMode('home')}>
              Zamonlarni ko'rish
            </button>
            <button className="btn-primary" onClick={startQuiz}>
              Qaytadan urinish
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
