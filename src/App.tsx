
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Cpu, Layers, HardDrive, ShieldCheck, Code2,
  ChevronRight, ChevronLeft, Zap, Monitor, Settings,
  Maximize, CheckCircle2, XCircle, RotateCcw, Lightbulb,
  Wrench
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import './App.css'

// Works both in dev (/) and on GitHub Pages (/repo-name/).
const asset = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`

type Slide = {
  tag: string
  title: string
  subtitle: string
  description: string
  example: string
  image: string
  imageGuide: string
  icon: LucideIcon
  points?: string[]
}

const slides: Slide[] = [
  {
    tag: '12-MA’RUZA',
    title: 'O‘RNATILGAN TIZIMLAR',
    subtitle: 'Tizimli dasturiy ta’minot tarkibi va vazifalari',
    description: 'Elektron qurilmalar ichida ishlaydigan dasturiy tizimlar, ularning tarkibi va loyihalashtirish usullarini o‘rganamiz.',
    example: 'Avtomobil, kir yuvish mashinasi, aqlli soat va tibbiy uskunalar o‘rnatilgan tizimlardan foydalanadi.',
    image: '/images/01-cover.jpg',
    imageGuide: 'O‘rnatilgan elektron qurilmalar',
    icon: Cpu
  },
  {
    tag: '01 · ASOSIY TUSHUNCHA',
    title: 'O‘rnatilgan tizim nima?',
    subtitle: 'Maxsus vazifani bajaruvchi elektron tizim',
    description: 'O‘rnatilgan tizim — muayyan qurilma yoki jarayonning ishlashini boshqarish uchun unga joylashtirilgan elektron apparat va maxsus dasturiy ta’minot majmuasidir.',
    example: 'Kir yuvish mashinasidagi boshqaruv platasi suv miqdorini, yuvish vaqtini va motor ishini nazorat qiladi.',
    image: '/images/02-intro.jpg',
    imageGuide: 'Kir yuvish mashinasining elektron boshqaruv platasi',
    icon: Cpu,
    points: [
      'Muayyan vazifaga mo‘ljallangan',
      'Qurilma ichiga joylashtiriladi',
      'Apparat va dasturiy qismlardan tashkil topadi'
    ]
  },
  {
    tag: '02 · ISHLASH PRINSIPI',
    title: 'O‘rnatilgan tizim qanday ishlaydi?',
    subtitle: 'Kirish → Qayta ishlash → Chiqish',
    description: 'Sensor tashqi muhitdan ma’lumot oladi. Mikrokontroller ma’lumotni dastur asosida qayta ishlaydi va ijro qurilmasiga buyruq yuboradi.',
    example: 'Harorat sensori 30°C ni aniqlaydi. Mikrokontroller ma’lumotni tekshiradi va ventilyatorni ishga tushiradi.',
    image: '/images/03-working.jpg',
    imageGuide: 'Mikrokontroller, harorat sensori va ventilyator',
    icon: Settings,
    points: [
      'Sensor — ma’lumotni qabul qiladi',
      'Protsessor — ma’lumotni qayta ishlaydi',
      'Ijro qurilmasi — buyruqni bajaradi'
    ]
  },
  {
    tag: '03 · QO‘LLANILISHI',
    title: 'Ular qayerlarda ishlatiladi?',
    subtitle: 'Kundalik hayotimizdagi elektron boshqaruv',
    description: 'O‘rnatilgan tizimlar maishiy texnika, transport, tibbiyot, sanoat va aloqa qurilmalarida uchraydi.',
    example: 'Avtomobilda elektron boshqaruv bloklari sensorlardan ma’lumot olib, turli jarayonlarni nazorat qiladi.',
    image: '/images/04-applications.jpg',
    imageGuide: 'Avtomobil, maishiy texnika va tibbiy uskunalar',
    icon: Monitor,
    points: [
      'Avtomobillar',
      'Kir yuvish mashinalari',
      'Tibbiy uskunalar',
      'Sanoat avtomatikasi'
    ]
  },
  {
    tag: '04 · XUSUSIYATLAR',
    title: 'O‘rnatilgan tizimlarning xususiyatlari',
    subtitle: 'Resurslar, vaqt va ishonchlilik',
    description: 'Bunday tizimlar cheklangan xotira va protsessor quvvatiga ega bo‘lishi mumkin. Ko‘pincha real vaqt talablariga javob berishi kerak.',
    example: 'Avtomobil xavfsizlik tizimi muhim sensor signaliga belgilangan vaqt ichida javob berishi zarur.',
    image: '/images/05-features.jpg',
    imageGuide: 'Mikrokontroller platasi va elektron komponentlar',
    icon: Zap,
    points: [
      'Cheklangan resurslar',
      'Real vaqt rejimida ishlash',
      'Ishonchlilik',
      'Xavfsizlik'
    ]
  },
  {
    tag: '05 · DASTURIY TA’MINOT',
    title: 'Tizimli dasturiy ta’minot tarkibi',
    subtitle: 'To‘rtta asosiy komponent',
    description: 'Tizimli dasturiy ta’minot operatsion tizim, drayverlar, kutubxonalar va boshqaruv dasturlaridan tashkil topadi.',
    example: 'Raspberry Pi qurilmasida operatsion tizim, drayver va kutubxonalar birgalikda ishlaydi.',
    image: '/images/06-components.jpg',
    imageGuide: 'Tizimli dasturiy ta’minotning to‘rtta komponenti',
    icon: Layers,
    points: [
      'Operatsion tizim',
      'Drayverlar',
      'Kutubxonalar',
      'Boshqaruv dasturlari'
    ]
  },
  {
    tag: '06 · OPERATSION TIZIM VA DRAYVERLAR',
    title: 'Operatsion tizim va drayverlar',
    subtitle: 'Apparat va dastur o‘rtasidagi aloqa',
    description: 'Operatsion tizim resurslarni, xotirani va jarayonlarni boshqaradi. Drayverlar dasturlarning elektron qurilmalar bilan aloqa qilishini ta’minlaydi.',
    example: 'Raspberry Pi Linux tizimida ishlashi mumkin. Uning drayverlari ulangan qurilmalar bilan aloqa qilishga yordam beradi.',
    image: '/images/07-os-drivers.jpg',
    imageGuide: 'Raspberry Pi, Linux va elektron qurilmalar',
    icon: Monitor,
    points: [
      'Operatsion tizim — tizim ishini boshqaradi',
      'Drayver — qurilma bilan aloqa o‘rnatadi',
      'Xotira va protsessor resurslarini boshqaradi'
    ]
  },
  {
    tag: '07 · KUTUBXONALAR VA BOSHQARUV',
    title: 'Kutubxonalar va boshqaruv dasturlari',
    subtitle: 'Tayyor funksiyalar va tizim nazorati',
    description: 'Kutubxonalar tez-tez ishlatiladigan algoritmlar va funksiyalarni taqdim etadi. Boshqaruv dasturlari tizimni nazorat qilish, diagnostika va monitoringni bajaradi.',
    example: 'Arduino loyihasida sensor kutubxonasi ma’lumot olishni osonlashtiradi, monitoring dasturi esa sensor holatini kuzatadi.',
    image: '/images/08-libraries-control.jpg',
    imageGuide: 'Arduino platasi, dastur kodi va boshqaruv paneli',
    icon: Code2,
    points: [
      'Tayyor funksiyalar va algoritmlar',
      'Dasturlash vaqtini tejash',
      'Diagnostika va monitoring',
      'Foydalanuvchi interfeysi'
    ]
  },
  {
    tag: '08 · TIZIM VAZIFALARI',
    title: 'Resurs, xotira va jarayonlarni boshqarish',
    subtitle: 'Tizim imkoniyatlaridan samarali foydalanish',
    description: 'Tizimli dasturiy ta’minot CPU vaqtini taqsimlaydi, xotirani boshqaradi va jarayonlarning bajarilish tartibini belgilaydi.',
    example: 'Aqlli soatda protsessor turli vazifalarni bajaradi. Tizim ularning vaqtini va xotiradan foydalanishini boshqaradi.',
    image: '/images/09-system-tasks.jpg',
    imageGuide: 'Protsessor, xotira va jarayonlarni boshqarish',
    icon: HardDrive,
    points: [
      'CPU vaqtini taqsimlash',
      'Statik va dinamik xotira boshqaruvi',
      'Xotira himoyasi',
      'Ustuvorlik asosida rejalashtirish',
      'Real vaqt chegaralari'
    ]
  },
  {
    tag: '09 · ARXITEKTURA VA XAVFSIZLIK',
    title: 'Dasturiy ta’minot arxitekturasi',
    subtitle: 'Modulli tuzilish, ishonchlilik va xavfsizlik',
    description: 'Modulli arxitektura dasturni mustaqil qismlarga ajratadi. Qatlamli arxitektura funksiyalarni qatlamlarga bo‘ladi. Ishonchlilik uchun xatolar aniqlanadi va tuzatiladi.',
    example: 'Aqlli uy tizimida sensor, boshqaruv moduli va interfeys alohida qismlarda tashkil qilinishi mumkin.',
    image: '/images/10-architecture-security.jpg',
    imageGuide: 'Modulli elektron tizim va xavfsizlik sinovlari',
    icon: ShieldCheck,
    points: [
      'Modulli tuzilish',
      'Qatlamli arxitektura',
      'Xatolarni aniqlash',
      'Xatolarni tuzatish',
      'Apparat va muhit cheklovlari'
    ]
  },
  {
    tag: '10 · LOYIHALASH VA SINOV',
    title: 'Tizim qanday yaratiladi va tekshiriladi?',
    subtitle: 'Talabdan tayyor qurilmagacha',
    description: 'Loyihalash talablarni aniqlash, arxitekturani ishlab chiqish, komponentlarni loyihalash, integratsiya va sinov bosqichlarini o‘z ichiga oladi. C, C++ va Assembler tillaridan foydalaniladi.',
    example: 'Arduino loyihasida avval talablar belgilanadi, C++ kod yoziladi, simulyatorda va haqiqiy platada tekshiriladi.',
    image: '/images/11-design-testing.jpg',
    imageGuide: 'Muhandis elektron platani dasturlash va sinash jarayonida',
    icon: Wrench,
    points: [
      'Talablarni aniqlash',
      'Arxitekturani ishlab chiqish',
      'Komponentlarni loyihalash',
      'C, C++ va Assembler',
      'Simulyator, emulyator va debugger'
    ]
  },
  {
    tag: '11 · OPTIMIZATSIYA VA XULOSA',
    title: 'Samarali tizim qanday yaratiladi?',
    subtitle: 'Kam resurs — yuqori samaradorlik',
    description: 'O‘rnatilgan tizimni optimallashtirish kod hajmini kamaytirish, bajarish tezligini oshirish va energiya sarfini kamaytirishga qaratiladi.',
    example: 'Batareyada ishlaydigan aqlli sensor energiyani tejaydigan dastur orqali uzoqroq ishlashi mumkin.',
    image: '/images/12-optimization.jpg',
    imageGuide: 'Energiya tejamkor mikrokontroller va elektron plata',
    icon: Zap,
    points: [
      'Kod hajmini kamaytirish',
      'Bajarish tezligini oshirish',
      'Energiya sarfini optimallashtirish',
      'Ishonchli va samarali ishlash'
    ]
  }
]

const quiz = [
  {
    question: 'O‘rnatilgan tizim nima?',
    options: [
      'Faqat internetga ulanish vositasi',
      'Muayyan qurilma yoki jarayonni boshqaruvchi elektron va dasturiy tizim',
      'Faqat matn yozish dasturi'
    ],
    answer: 1,
    explanation: 'O‘rnatilgan tizim muayyan qurilma yoki jarayonni boshqarish uchun yaratiladi.'
  },
  {
    question: 'O‘rnatilgan tizimning ishlash ketma-ketligi qaysi?',
    options: [
      'Chiqish → Kirish → Qayta ishlash',
      'Kirish → Qayta ishlash → Chiqish',
      'Faqat qayta ishlash'
    ],
    answer: 1,
    explanation: 'Sensor ma’lumot oladi, protsessor uni qayta ishlaydi va ijro qurilmasi buyruqni bajaradi.'
  },
  {
    question: 'Drayverning vazifasi nima?',
    options: [
      'Qurilma bilan dasturiy aloqa o‘rnatish',
      'Faqat rasm ko‘rsatish',
      'Xotira hajmini fizik oshirish'
    ],
    answer: 0,
    explanation: 'Drayver qurilma va dastur o‘rtasidagi aloqa interfeysini taqdim etadi.'
  },
  {
    question: 'O‘rnatilgan tizimlarda keng qo‘llaniladigan tillar qaysi?',
    options: [
      'Faqat HTML',
      'C va C++',
      'Faqat SQL'
    ],
    answer: 1,
    explanation: 'C va C++ o‘rnatilgan tizimlarda keng qo‘llaniladigan dasturlash tillaridir.'
  },
  {
    question: 'Optimizatsiyaning maqsadi nima?',
    options: [
      'Energiya sarfini oshirish',
      'Tizimni sekinlashtirish',
      'Samaradorlikni yaxshilash'
    ],
    answer: 2,
    explanation: 'Optimizatsiya kod hajmi, bajarish tezligi va energiya sarfini yaxshilashga qaratiladi.'
  }
]

export default function App() {
  const [current, setCurrent] = useState(-1)
  const [imageError, setImageError] = useState(false)
  const [showQuiz, setShowQuiz] = useState(false)
  const [answers, setAnswers] = useState<number[]>([])
  const [submitted, setSubmitted] = useState(false)

  const slide = slides[Math.max(current, 0)]
  const Icon = slide.icon

  const next = () => {
    if (current === -1) {
      setCurrent(0)
      setImageError(false)
    } else if (current < slides.length - 1) {
      setCurrent(value => value + 1)
      setImageError(false)
    } else {
      setShowQuiz(true)
    }
  }

  const prev = () => {
    if (current > 0) setCurrent(value => value - 1)
    else if (current === 0) setCurrent(-1)
    setImageError(false)
  }

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (showQuiz) {
        if (event.key === 'Escape') setShowQuiz(false)
        return
      }

      if (event.key === 'ArrowRight' || event.key === ' ') {
        event.preventDefault()
        setCurrent(value => Math.min(value + 1, slides.length - 1))
        setImageError(false)
      }

      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        setCurrent(value => Math.max(value - 1, -1))
        setImageError(false)
      }

      if (event.key.toLowerCase() === 'f') {
        if (!document.fullscreenElement) {
          document.documentElement.requestFullscreen?.()
        } else {
          document.exitFullscreen?.()
        }
      }
    }

    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [showQuiz])

  const score = quiz.reduce(
    (total, question, index) =>
      total + (answers[index] === question.answer ? 1 : 0),
    0
  )

  return (
    <main className="presentation">
      <style>{`
        html, body, #root {
          width: 100%;
          height: 100%;
          margin: 0;
          overflow: hidden !important;
        }

        .presentation {
          width: 100%;
          height: 100vh !important;
          height: 100dvh !important;
          min-height: 0 !important;
          overflow: hidden !important;
          display: flex !important;
          flex-direction: column !important;
        }

        .topbar {
          position: relative !important;
          flex: 0 0 64px !important;
          min-height: 64px !important;
          box-sizing: border-box !important;
        }

        .slide-area {
          position: relative !important;
          flex: 1 1 auto !important;
          min-height: 0 !important;
          overflow: hidden !important;
          display: flex !important;
          align-items: stretch !important;
          justify-content: center !important;
          padding: 10px clamp(12px, 2.5vw, 36px) !important;
          box-sizing: border-box !important;
        }

        .slide-area > * {
          width: 100%;
          min-height: 0;
        }

        .intro-screen {
          height: 100% !important;
          min-height: 0 !important;
          max-height: 100% !important;
          box-sizing: border-box !important;
        }

        .intro-screen h1 {
          font-size: clamp(29px, 3.7vw, 54px) !important;
          line-height: 1.02 !important;
          overflow-wrap: normal !important;
          word-break: normal !important;
        }

        .controls {
          position: relative !important;
          flex: 0 0 76px !important;
          min-height: 76px !important;
          box-sizing: border-box !important;
        }

        .intro-screen button {
          white-space: nowrap;
        }

        @media (max-width: 900px) {
          .intro-screen {
            grid-template-columns: minmax(0, 1fr) minmax(170px, .65fr) !important;
          }
        }

        @media (max-width: 680px) {
          .topbar {
            flex-basis: 54px !important;
            min-height: 54px !important;
          }

          .lecture {
            display: none !important;
          }

          .slide-area {
            padding: 8px !important;
          }

          .intro-screen {
            grid-template-columns: minmax(0, 1fr) !important;
            align-content: center !important;
            overflow-y: auto !important;
          }

          .intro-screen > div:nth-of-type(4) {
            display: none !important;
          }

          .intro-screen h1 {
            font-size: clamp(27px, 7vw, 42px) !important;
          }

          .controls {
            flex-basis: 66px !important;
            min-height: 66px !important;
          }
        }

        @media (max-height: 760px) and (min-width: 681px) {
          .topbar {
            flex-basis: 54px !important;
            min-height: 54px !important;
          }

          .controls {
            flex-basis: 64px !important;
            min-height: 64px !important;
          }

          .slide-area {
            padding-top: 6px !important;
            padding-bottom: 6px !important;
          }

          .intro-screen {
            padding: 16px clamp(16px, 2vw, 28px) !important;
            gap: 14px !important;
          }

          .intro-screen h1 {
            font-size: clamp(26px, 3vw, 40px) !important;
            margin-bottom: 8px !important;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .intro-screen *,
          .intro-screen *::before,
          .intro-screen *::after {
            animation-duration: 0.01ms !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>

      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header className="topbar">
        <div className="brand"><Cpu /> EMBEDDED<span>LAB</span></div>
        <div className="lecture">12-MA’RUZA · INTERACTIVE</div>
        <div className="counter">
          {current === -1
            ? 'INTRO'
            : `${String(current + 1).padStart(2, '0')} / ${slides.length}`}
        </div>
      </header>

      <section className="slide-area">
        <AnimatePresence mode="wait">
          {current === -1 ? (
            <motion.div
              key="intro"
              className="intro-screen"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 1.03, filter: 'blur(8px)' }}
              transition={{ duration: 0.65 }}
              style={{
                position: 'relative',
                width: '100%',
                height: '100%',
                minHeight: 0,
                maxHeight: '100%',
                display: 'grid',
                gridTemplateColumns: 'minmax(0, 1.12fr) minmax(220px, 0.88fr)',
                alignItems: 'center',
                gap: 'clamp(14px, 2.5vw, 36px)',
                padding: 'clamp(16px, 2.4vw, 34px)',
                overflow: 'hidden',
                borderRadius: '24px',
                background: 'radial-gradient(circle at 78% 45%, rgba(16,120,190,.26), transparent 34%), linear-gradient(125deg, #061426 0%, #071d38 52%, #03101f 100%)',
                border: '1px solid rgba(75,190,255,.22)',
                boxSizing: 'border-box'
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  pointerEvents: 'none',
                  opacity: 0.22,
                  backgroundImage: 'linear-gradient(rgba(67,170,255,.12) 1px, transparent 1px), linear-gradient(90deg, rgba(67,170,255,.12) 1px, transparent 1px)',
                  backgroundSize: '42px 42px'
                }}
              />

              <motion.div
                style={{
                  position: 'absolute',
                  width: 300,
                  height: 300,
                  borderRadius: '50%',
                  border: '1px solid rgba(59,190,255,.18)',
                  right: '10%',
                  top: '12%',
                  pointerEvents: 'none'
                }}
                animate={{
                  scale: [1, 1.08, 1],
                  opacity: [0.35, 0.75, 0.35],
                  rotate: 360
                }}
                transition={{
                  duration: 24,
                  repeat: Infinity,
                  ease: 'linear'
                }}
              />

              <div style={{ position: 'relative', zIndex: 1, maxWidth: 720 }}>
                <motion.div
                  initial={{ y: -55, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    delay: 0.35,
                    duration: 0.8,
                    type: 'spring',
                    stiffness: 85
                  }}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 10,
                    color: '#63caff',
                    fontWeight: 800,
                    letterSpacing: '0.2em',
                    fontSize: 'clamp(11px, 1.2vw, 14px)',
                    marginBottom: 22
                  }}
                >
                  <Cpu size={22} /> 12-MA’RUZA · O‘RNATILGAN TIZIMLAR
                </motion.div>

                <motion.h1
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.9, duration: 1 }}
                  style={{
                    margin: '0 0 18px',
                    width: '100%',
                    color: '#f4f9ff',
                    fontSize: 'clamp(25px, 3vw, 43px)',
                    lineHeight: 1.15,
                    fontWeight: 900,
                    letterSpacing: '-0.045em'
                  }}
                >
                  <span>O‘RNATILGAN TIZIMLARNING</span>
                  <br />
                  <span style={{ color: '#55c7ff' }}>
                    DASTURIY TA’MINOTINI LOYIHALASHTIRISH
                  </span>
                </motion.h1>

                <motion.p
                  initial={{ y: 35, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 1.9, duration: 0.7 }}
                  style={{
                    color: '#a9c2dc',
                    fontSize: 'clamp(15px, 1.5vw, 19px)',
                    lineHeight: 1.65,
                    maxWidth: 650,
                    margin: '0 0 18px'
                  }}
                >
                  Tizimli dasturiy ta’minot tarkibi va vazifalari
                </motion.p>

                <motion.div
                  initial={{ y: 28, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 2.55, duration: 0.65 }}
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: 10,
                    marginBottom: 18
                  }}
                >
                  <div
                    style={{
                      padding: '13px 18px',
                      borderRadius: 12,
                      background: 'rgba(27,112,174,.2)',
                      border: '1px solid rgba(88,190,255,.28)'
                    }}
                  >
                    <div style={{
                      color: '#77cfff',
                      fontSize: 11,
                      letterSpacing: '.13em',
                      fontWeight: 800
                    }}>
                      GURUH
                    </div>
                    <div style={{
                      color: '#fff',
                      fontSize: 20,
                      fontWeight: 800
                    }}>
                      610 – 24
                    </div>
                  </div>

                  <div
                    style={{
                      padding: '13px 18px',
                      borderRadius: 12,
                      background: 'rgba(27,112,174,.2)',
                      border: '1px solid rgba(88,190,255,.28)'
                    }}
                  >
                    <div style={{
                      color: '#77cfff',
                      fontSize: 11,
                      letterSpacing: '.13em',
                      fontWeight: 800
                    }}>
                      TAYYORLADI
                    </div>
                    <div style={{
                      color: '#fff',
                      fontSize: 15,
                      fontWeight: 700
                    }}>
                      Muhammadjonov Mutaljon Abdurasul o‘g‘li
                    </div>
                  </div>
                </motion.div>

                <motion.button
                  initial={{ y: 25, opacity: 0, scale: 0.94 }}
                  animate={{ y: 0, opacity: 1, scale: 1 }}
                  transition={{
                    delay: 3.25,
                    duration: 0.65,
                    type: 'spring'
                  }}
                  onClick={next}
                  whileHover={{
                    scale: 1.045,
                    boxShadow: '0 0 32px rgba(28,169,255,.38)'
                  }}
                  whileTap={{ scale: 0.97 }}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 12,
                    padding: '15px 24px',
                    border: 0,
                    borderRadius: 12,
                    color: '#fff',
                    fontSize: 15,
                    fontWeight: 800,
                    cursor: 'pointer',
                    background: 'linear-gradient(100deg, #168bf1, #17c4e8)',
                    boxShadow: '0 10px 30px rgba(0,145,255,.2)'
                  }}
                >
                  TAQDIMOTNI BOSHLASH <ChevronRight size={20} />
                </motion.button>
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 0.72, rotate: -8 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{
                  delay: 1.35,
                  duration: 1.05,
                  type: 'spring',
                  stiffness: 65
                }}
                style={{
                  position: 'relative',
                  zIndex: 1,
                  display: 'grid',
                  placeItems: 'center',
                  minHeight: 280
                }}
              >
                <motion.div
                  animate={{
                    y: [0, -12, 0],
                    rotate: [0, 1.5, 0]
                  }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: 'easeInOut'
                  }}
                  style={{
                    position: 'relative',
                    width: 'min(100%, 430px)',
                    aspectRatio: '16 / 9',
                    maxHeight: 'min(42vh, 280px)',
                    overflow: 'hidden',
                    borderRadius: 24,
                    border: '1px solid rgba(91,202,255,.45)',
                    background: 'rgba(4,20,39,.92)',
                    boxShadow: '0 0 75px rgba(0,153,255,.22), inset 0 0 45px rgba(28,157,255,.12)'
                  }}
                >
                  <img
                    src={asset('/images/00-title.webp')}
                    alt="O‘rnatilgan tizimlar: mikrokontroller, sensorlar va boshqaruv qurilmalari"
                    style={{
                      width: '100%',
                      height: '100%',
                      display: 'block',
                      objectFit: 'cover'
                    }}
                  />

                  <div
                    style={{
                      position: 'absolute',
                      left: 0,
                      right: 0,
                      bottom: 0,
                      padding: '24px 16px 13px',
                      color: '#fff',
                      fontSize: 11,
                      fontWeight: 800,
                      letterSpacing: '.2em',
                      background: 'linear-gradient(transparent, rgba(2,12,30,.88))'
                    }}
                  >
                    EMBEDDED SYSTEM
                    <span style={{ color: '#35d6bd', marginLeft: 10 }}>
                      ● ONLINE
                    </span>
                  </div>
                </motion.div>

                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 30,
                    repeat: Infinity,
                    ease: 'linear'
                  }}
                  style={{
                    position: 'absolute',
                    width: 'min(112%, 360px)',
                    aspectRatio: '1 / 1',
                    borderRadius: '50%',
                    border: '1px dashed rgba(67,191,255,.28)',
                    pointerEvents: 'none'
                  }}
                />

                <motion.div
                  animate={{
                    opacity: [0.35, 1, 0.35],
                    scale: [0.96, 1.04, 0.96]
                  }}
                  transition={{ duration: 2.8, repeat: Infinity }}
                  style={{
                    position: 'absolute',
                    right: '5%',
                    top: '12%',
                    color: '#5bd0ff'
                  }}
                >
                  <Zap size={34} />
                </motion.div>
              </motion.div>
            </motion.div>
          ) : (
            <motion.div
              key={current}
              className="slide-content"
              initial={{ opacity: 0, y: 25, filter: 'blur(7px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -20, filter: 'blur(7px)' }}
              transition={{ duration: 0.45 }}
            >
              <div className="slide-copy">
                <span className="eyebrow">
                  <span className="live-dot" /> {slide.tag}
                </span>

                <h1>{slide.title}</h1>
                <h2>{slide.subtitle}</h2>
                <p>{slide.description}</p>

                {slide.points && (
                  <ul className="points-list">
                    {slide.points.map(point => (
                      <li key={point}>
                        <CheckCircle2 size={16} /> {point}
                      </li>
                    ))}
                  </ul>
                )}

                <div className="example-card">
                  <span><Lightbulb size={14} /> HAYOTIY MISOL</span>
                  <p>{slide.example}</p>
                </div>

                <div className="slide-actions">
                  <button onClick={next}>
                    {current === slides.length - 1
                      ? 'Testni boshlash'
                      : 'Keyingi slayd'}
                    <ChevronRight size={18} />
                  </button>
                  <span>← → BOSHQARISH</span>
                </div>
              </div>

              <div className="visual">
                {!imageError ? (
                  <motion.div
                    className="photo-card"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6 }}
                  >
                    <img
                      src={asset(slide.image)}
                      alt={slide.title}
                      onError={() => setImageError(true)}
                    />
                    <div className="photo-label">
                      <Icon size={18} /> {slide.imageGuide}
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    className="photo-placeholder"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <div className="placeholder-icon">
                      <Icon size={75} />
                    </div>
                    <h3>{slide.title}</h3>
                    <p>Shu mavzuga mos rasmni joylashtiring:</p>
                    <span>{slide.image}</span>
                    <small>{slide.imageGuide}</small>
                  </motion.div>
                )}

                <div className="visual-caption">
                  EMBEDDED SYSTEM <span>● ONLINE</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      <footer className="controls">
        <button
          className="nav-btn"
          onClick={prev}
          disabled={current <= -1}
        >
          <ChevronLeft /> Oldingi
        </button>

        <div className="progress">
          {slides.map((_, index) => (
            <button
              key={index}
              className={
                index === current
                  ? 'progress-dot active'
                  : 'progress-dot'
              }
              onClick={() => {
                setCurrent(index)
                setImageError(false)
              }}
              aria-label={`Slayd ${index + 1}`}
            />
          ))}
        </div>

        <div className="footer-actions">
          <button
            className="icon-btn"
            title="To‘liq ekran (F)"
            onClick={() => {
              if (!document.fullscreenElement) {
                document.documentElement.requestFullscreen?.()
              } else {
                document.exitFullscreen?.()
              }
            }}
          >
            <Maximize size={17} />
          </button>

          <button className="nav-btn" onClick={next}>
            {current === -1
              ? 'Boshlash'
              : current === slides.length - 1
                ? 'Test'
                : 'Keyingi'}
            <ChevronRight />
          </button>
        </div>
      </footer>

      <AnimatePresence>
        {showQuiz && (
          <motion.div
            className="quiz-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="quiz-panel">
              <button
                className="quiz-close"
                onClick={() => setShowQuiz(false)}
              >
                ✕
              </button>

              <span className="eyebrow">YAKUNIY NAZORAT</span>
              <h2>Bilimingizni sinab ko‘ring!</h2>

              {quiz.map((question, index) => (
                <div className="quiz-question" key={question.question}>
                  <h3>{index + 1}. {question.question}</h3>

                  {question.options.map((option, optionIndex) => (
                    <button
                      key={option}
                      className={`quiz-option ${
                        answers[index] === optionIndex ? 'selected' : ''
                      } ${
                        submitted && optionIndex === question.answer
                          ? 'correct'
                          : ''
                      } ${
                        submitted &&
                        answers[index] === optionIndex &&
                        optionIndex !== question.answer
                          ? 'wrong'
                          : ''
                      }`}
                      onClick={() => {
                        if (!submitted) {
                          setAnswers(oldAnswers => {
                            const updated = [...oldAnswers]
                            updated[index] = optionIndex
                            return updated
                          })
                        }
                      }}
                    >
                      {option}

                      {submitted && optionIndex === question.answer && (
                        <CheckCircle2 size={17} />
                      )}

                      {submitted &&
                        answers[index] === optionIndex &&
                        optionIndex !== question.answer && (
                          <XCircle size={17} />
                        )}
                    </button>
                  ))}

                  {submitted && (
                    <p className="quiz-explanation">
                      {question.explanation}
                    </p>
                  )}
                </div>
              ))}

              {!submitted ? (
                <button
                  className="quiz-submit"
                  disabled={quiz.some(
                    (_, index) => answers[index] === undefined
                  )}
                  onClick={() => setSubmitted(true)}
                >
                  Natijani tekshirish
                </button>
              ) : (
                <div className="quiz-result">
                  <h3>Natijangiz: {score} / {quiz.length}</h3>

                  <p>
                    {score === quiz.length
                      ? 'Ajoyib! Barcha savollarga to‘g‘ri javob berdingiz.'
                      : 'Yaxshi! Ma’ruzani yana bir bor ko‘rib chiqing.'}
                  </p>

                  <button
                    className="quiz-submit"
                    onClick={() => {
                      setAnswers([])
                      setSubmitted(false)
                    }}
                  >
                    <RotateCcw size={16} /> Qayta ishlash
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}
