import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'
import PageShell from '../components/ui/PageShell'
import { timeline } from '../data/timeline'

export default function TimelinePage() {
  const [active, setActive] = useState(0)
  const navigate = useNavigate()
  const item = timeline[active]

  return (
    <PageShell title="Línea del tiempo" subtitle="Los acontecimientos que marcaron el Porfiriato" wide>
      <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
        {/* timeline rail */}
        <div className="relative">
          <div className="absolute bottom-4 left-[52px] top-4 w-px bg-gradient-to-b from-gold/10 via-gold/50 to-gold/10" />
          <div className="space-y-2">
            {timeline.map((t, i) => (
              <button
                key={t.year + t.title}
                onClick={() => setActive(i)}
                className={`relative flex w-full items-center gap-4 rounded-sm px-4 py-3 text-left transition ${
                  i === active ? 'bg-coffee/70' : 'hover:bg-coffee/30'
                }`}
              >
                <span
                  className={`z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-[10px] font-display ${
                    i === active
                      ? 'border-gold bg-gold text-coal'
                      : 'border-gold/40 bg-coal text-gold'
                  }`}
                >
                  {i + 1}
                </span>
                <div className="min-w-0">
                  <div className={`font-display text-sm ${i === active ? 'text-gold' : 'text-ivory/70'}`}>
                    {t.year}
                  </div>
                  <div className="truncate text-xs text-beige/70">{t.title}</div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* detail panel */}
        <motion.div
          key={active}
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45 }}
          className="gold-frame self-start rounded-sm bg-coffee/40 p-8 backdrop-blur-sm"
        >
          <div className="mb-2 text-[11px] uppercase tracking-[0.35em] text-gold">{item.year}</div>
          <h2 className="font-display text-2xl text-ivory">{item.title}</h2>
          <p className="mt-4 font-editorial text-lg leading-relaxed text-ivory/85">{item.body}</p>
          <button
            onClick={() => navigate(`/museum/room/${item.room}`)}
            className="mt-6 flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-gold transition hover:text-ivory"
          >
            Visitar sala relacionada <ChevronRight size={14} />
          </button>
        </motion.div>
      </div>
    </PageShell>
  )
}
