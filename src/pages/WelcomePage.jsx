import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { DoorOpen, BookOpen, Landmark } from 'lucide-react'
import cdmx1909 from '../assets/images/cdmx1909.jpg'

const INTRO_LINES = [
  'Ciudad de México · 1876',
  'Un país que busca orden tras décadas de guerra.',
  'Un militar que promete estabilidad.',
  'Una era que transformará a México.',
]

export default function WelcomePage() {
  const navigate = useNavigate()
  const [phase, setPhase] = useState('intro') // intro | title | menu
  const [lineIdx, setLineIdx] = useState(0)

  // intro sequence
  useEffect(() => {
    if (phase !== 'intro') return
    if (lineIdx < INTRO_LINES.length) {
      const t = setTimeout(() => setLineIdx((i) => i + 1), 1800)
      return () => clearTimeout(t)
    }
    const t = setTimeout(() => setPhase('title'), 1000)
    return () => clearTimeout(t)
  }, [phase, lineIdx])

  // title -> menu (pure timers, no external animation dependency)
  useEffect(() => {
    if (phase !== 'title') return
    const t = setTimeout(() => setPhase('menu'), 3000)
    return () => clearTimeout(t)
  }, [phase])

  const enterMuseum = () => {
    setPhase('fade')
    setTimeout(() => navigate('/museum'), 900)
  }

  return (
    <div className="relative h-full w-full overflow-hidden bg-coal vignette">
      {/* historical photograph backdrop */}
      <img
        src={cdmx1909}
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-[0.13] sepia-[0.6]"
        style={{ maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)', WebkitMaskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)' }}
      />
      {/* ambient backdrop */}
      <div
        className="absolute inset-0 opacity-50"
        style={{
          background:
            'radial-gradient(ellipse at 50% 110%, rgba(185,154,98,0.35), transparent 60%), radial-gradient(ellipse at 80% 0%, rgba(52,72,60,0.5), transparent 55%)',
        }}
      />
      {/* particles */}
      {Array.from({ length: 24 }).map((_, i) => (
        <span
          key={i}
          className="particle"
          style={{
            left: `${(i * 41) % 100}%`,
            bottom: '-10px',
            width: `${4 + (i % 4)}px`,
            height: `${4 + (i % 4)}px`,
            animationDuration: `${14 + (i % 7) * 3}s`,
            animationDelay: `${(i % 10) * 1.4}s`,
          }}
        />
      ))}

      <AnimatePresence mode="wait">
        {phase === 'intro' && (
          <motion.div
            key="intro"
            className="absolute inset-0 z-10 flex items-center justify-center"
            exit={{ opacity: 0, transition: { duration: 1.4 } }}
          >
            <div className="text-center">
              <AnimatePresence mode="wait">
                {lineIdx < INTRO_LINES.length && (
                  <motion.p
                    key={lineIdx}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 1.1, ease: 'easeOut' }}
                    className="font-editorial text-3xl italic text-ivory/80 sm:text-5xl"
                  >
                    {INTRO_LINES[lineIdx]}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}

        {(phase === 'title' || phase === 'menu' || phase === 'fade') && (
          <motion.div
            key="title"
            className="absolute inset-0 z-10 flex flex-col items-center justify-center px-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5 }}
          >
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.5, duration: 1.6, ease: 'easeInOut' }}
              className="mb-10 h-px w-40 bg-gradient-to-r from-transparent via-gold to-transparent sm:w-72"
            />
            <p className="mb-6 text-center text-[10px] uppercase tracking-[0.3em] text-gold sm:text-sm sm:tracking-[0.5em]">
              Museo Virtual · 1876 — 1911
            </p>
            <h1
              className="title-reveal font-display text-center font-bold text-ivory"
              style={{
                fontSize: 'clamp(2.4rem, 11vw, 7.5rem)',
                lineHeight: 1.05,
                textShadow: '0 0 50px rgba(185,154,98,0.4)',
              }}
            >
              EL PORFIRIATO
            </h1>
            <p className="subtitle-fade mt-8 max-w-2xl px-2 text-center font-editorial text-lg italic leading-relaxed text-beige sm:text-2xl">
              Treinta y cinco años de «orden y progreso»: modernización, desigualdad,
              resistencia y revolución. Un recorrido inmersivo por la era de Porfirio Díaz.
            </p>

            {phase === 'menu' && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="menu-rise mt-12 flex w-full max-w-md flex-col items-center gap-3 px-4 sm:mt-14 sm:w-auto sm:max-w-none sm:flex-row"
              >
                <button
                  onClick={enterMuseum}
                  className="glow-gold group flex w-full items-center justify-center gap-3 rounded-sm border border-gold/60 bg-coffee/60 px-8 py-4 font-display text-sm uppercase tracking-[0.25em] text-ivory backdrop-blur transition hover:bg-coffee sm:w-auto"
                >
                  <DoorOpen size={18} className="shrink-0 text-gold transition group-hover:scale-110" />
                  Entrar al museo
                </button>
                <button
                  onClick={() => navigate('/about')}
                  className="group flex w-full items-center justify-center gap-3 rounded-sm border border-ivory/20 bg-transparent px-8 py-4 font-display text-sm uppercase tracking-[0.25em] text-ivory/80 backdrop-blur transition hover:border-gold/50 hover:text-ivory sm:w-auto"
                >
                  <BookOpen size={18} className="shrink-0 text-beige transition group-hover:text-gold" />
                  Conocer el Porfiriato
                </button>
              </motion.div>
            )}
            {phase === 'fade' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute inset-0 z-20 bg-coal"
                transition={{ duration: 0.8 }}
              />
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="absolute bottom-6 left-0 right-0 z-10 flex items-center justify-center gap-2 text-[10px] uppercase tracking-[0.3em] text-beige/50">
        <Landmark size={12} /> Una experiencia histórica inmersiva
      </div>
    </div>
  )
}
