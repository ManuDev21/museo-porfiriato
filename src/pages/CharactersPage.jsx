import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronRight, User } from 'lucide-react'
import PageShell from '../components/ui/PageShell'
import { characters } from '../data/characters'
import { imageById } from '../data/gallery'

const portraitById = {
  'porfirio-diaz': imageById['retrato-diaz'],
  'francisco-madero': imageById['madero'],
}

export default function CharactersPage() {
  const [active, setActive] = useState(0)
  const navigate = useNavigate()
  const c = characters[active]

  return (
    <PageShell title="Personajes históricos" subtitle="Figuras del Porfiriato, en su contexto" wide>
      <div className="grid gap-8 lg:grid-cols-[340px_1fr]">
        <div className="space-y-2">
          {characters.map((p, i) => (
            <button
              key={p.id}
              onClick={() => setActive(i)}
              className={`flex w-full items-center gap-4 rounded-sm border px-4 py-4 text-left transition ${
                i === active
                  ? 'border-gold/60 bg-coffee/70'
                  : 'border-transparent bg-coffee/20 hover:bg-coffee/40'
              }`}
            >
              {portraitById[p.id] ? (
                <img
                  src={portraitById[p.id]}
                  alt={p.name}
                  className="h-11 w-11 shrink-0 rounded-full border object-cover sepia-[0.4]"
                />
              ) : (
                <span
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border ${
                    i === active ? 'border-gold bg-gold/15 text-gold' : 'border-gold/30 text-beige/60'
                  }`}
                >
                  <User size={18} />
                </span>
              )}
              <div className="min-w-0">
                <div className={`font-display text-sm ${i === active ? 'text-ivory' : 'text-ivory/70'}`}>
                  {p.name}
                </div>
                <div className="truncate text-xs text-beige/60">{p.role}</div>
              </div>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={c.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            className="gold-frame rounded-sm bg-coffee/40 p-8 backdrop-blur-sm"
          >
            {portraitById[c.id] && (
              <div className="gold-frame mb-6 max-w-xs overflow-hidden rounded-sm">
                <img
                  src={portraitById[c.id]}
                  alt={`Retrato de ${c.name}`}
                  className="w-full object-cover sepia-[0.3]"
                />
              </div>
            )}
            <div className="mb-1 text-[11px] uppercase tracking-[0.35em] text-gold">{c.dates}</div>
            <h2 className="font-display text-3xl text-ivory">{c.name}</h2>
            <p className="mt-1 font-editorial text-lg italic text-beige">{c.role}</p>
            <p className="mt-5 font-editorial text-lg leading-relaxed text-ivory/85">{c.bio}</p>
            <div className="mt-5 border-l-2 border-gold/50 pl-5">
              <p className="font-editorial text-base italic leading-relaxed text-beige/90">{c.context}</p>
            </div>
            <button
              onClick={() => navigate(`/museum/room/${c.room}`)}
              className="mt-6 flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-gold transition hover:text-ivory"
            >
              Ver en el museo <ChevronRight size={14} />
            </button>
          </motion.div>
        </AnimatePresence>
      </div>
    </PageShell>
  )
}
