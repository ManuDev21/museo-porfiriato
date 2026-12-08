import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2, XCircle, RotateCcw, Trophy } from 'lucide-react'
import PageShell from '../components/ui/PageShell'
import { quiz } from '../data/quiz'

export default function QuizPage() {
  const [idx, setIdx] = useState(0)
  const [selected, setSelected] = useState(null)
  const [score, setScore] = useState(0)
  const [done, setDone] = useState(false)

  const q = quiz[idx]

  const answer = (i) => {
    if (selected !== null) return
    setSelected(i)
    if (i === q.correct) setScore((s) => s + 1)
  }

  const next = () => {
    if (idx + 1 >= quiz.length) setDone(true)
    else {
      setIdx((i) => i + 1)
      setSelected(null)
    }
  }

  const reset = () => {
    setIdx(0)
    setSelected(null)
    setScore(0)
    setDone(false)
  }

  const pct = Math.round((score / quiz.length) * 100)

  return (
    <PageShell title="Evaluación histórica" subtitle="Comprueba lo aprendido en el recorrido">
      <AnimatePresence mode="wait">
        {done ? (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="gold-frame mx-auto max-w-lg rounded-sm bg-coffee/50 p-10 text-center backdrop-blur-sm"
          >
            <Trophy size={40} className="mx-auto mb-4 text-gold" />
            <div className="font-display text-5xl text-ivory">{score}/{quiz.length}</div>
            <p className="mt-3 font-editorial text-lg italic text-beige">
              {pct >= 80
                ? 'Excelente dominio del periodo porfirista.'
                : pct >= 50
                ? 'Buen avance. Recorra las salas para reforzar los temas.'
                : 'Le recomendamos volver a explorar el museo y la línea del tiempo.'}
            </p>
            <button
              onClick={reset}
              className="mt-6 inline-flex items-center gap-2 rounded-sm border border-gold/60 bg-coffee/60 px-6 py-3 font-display text-xs uppercase tracking-[0.3em] text-ivory transition hover:bg-coffee"
            >
              <RotateCcw size={14} /> Reintentar
            </button>
          </motion.div>
        ) : (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.35 }}
            className="mx-auto max-w-2xl"
          >
            <div className="mb-4 flex items-center justify-between text-[11px] uppercase tracking-[0.3em] text-beige/60">
              <span>
                Pregunta {idx + 1} de {quiz.length}
              </span>
              <span className="text-gold">{score} aciertos</span>
            </div>
            <div className="h-1 w-full overflow-hidden rounded-full bg-coffee/60">
              <motion.div
                className="h-full bg-gold"
                animate={{ width: `${((idx + (selected !== null ? 1 : 0)) / quiz.length) * 100}%` }}
                transition={{ duration: 0.4 }}
              />
            </div>

            <div className="gold-frame mt-6 rounded-sm bg-coffee/50 p-8 backdrop-blur-sm">
              <h2 className="font-editorial text-2xl leading-snug text-ivory">{q.question}</h2>
              <div className="mt-6 space-y-3">
                {q.options.map((opt, i) => {
                  const isCorrect = i === q.correct
                  const isSelected = i === selected
                  let cls = 'border-ivory/15 bg-transparent text-ivory/80 hover:border-gold/50 hover:bg-coffee/40'
                  if (selected !== null) {
                    if (isCorrect) cls = 'border-green-700/60 bg-green-900/20 text-ivory'
                    else if (isSelected) cls = 'border-red-800/60 bg-red-900/20 text-ivory'
                    else cls = 'border-ivory/10 text-ivory/40'
                  }
                  return (
                    <button
                      key={opt}
                      onClick={() => answer(i)}
                      disabled={selected !== null}
                      className={`flex w-full items-center justify-between rounded-sm border px-5 py-3.5 text-left font-editorial text-lg transition ${cls}`}
                    >
                      <span>{opt}</span>
                      {selected !== null && isCorrect && <CheckCircle2 size={18} className="text-green-500" />}
                      {selected !== null && isSelected && !isCorrect && <XCircle size={18} className="text-red-400" />}
                    </button>
                  )
                })}
              </div>
              {selected !== null && (
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-5 border-l-2 border-gold/50 pl-4 font-editorial text-base italic leading-relaxed text-beige"
                >
                  {q.explanation}
                </motion.p>
              )}
              {selected !== null && (
                <button
                  onClick={next}
                  className="mt-6 rounded-sm border border-gold/60 bg-coffee/60 px-6 py-3 font-display text-xs uppercase tracking-[0.3em] text-ivory transition hover:bg-coffee"
                >
                  {idx + 1 >= quiz.length ? 'Ver resultado' : 'Siguiente'}
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageShell>
  )
}
