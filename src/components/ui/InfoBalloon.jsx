import { AnimatePresence, motion } from 'framer-motion'
import { X, CalendarDays, ScrollText, Volume2 } from 'lucide-react'
import { useMuseumStore } from '../../store/museumStore'
import { speak, stopSpeaking } from '../../utils/speak'

export default function InfoBalloon() {
  const { activeInfo, setActiveInfo } = useMuseumStore()

  const close = () => {
    stopSpeaking()
    setActiveInfo(null)
  }

  const listen = () => {
    speak(`${activeInfo.title}. ${activeInfo.body} ${activeInfo.context ?? ''}`)
  }

  return (
    <AnimatePresence>
      {activeInfo && (
        <motion.div
          key={activeInfo.id}
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.97 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute bottom-6 left-1/2 z-40 w-[min(92vw,600px)] -translate-x-1/2"
          role="dialog"
          aria-modal="true"
        >
          <div className="gold-frame pointer-events-auto rounded-sm bg-coal/95 backdrop-blur-md">
            <button
              onClick={close}
              aria-label="Cerrar"
              className="absolute right-3 top-3 z-10 rounded-full border border-gold/40 p-1.5 text-gold transition hover:bg-gold/10"
            >
              <X size={18} />
            </button>
            <div className="p-6">
              {activeInfo.date && (
                <div className="mb-2 flex items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-gold">
                  <CalendarDays size={13} /> {activeInfo.date}
                </div>
              )}
              <h3 className="pr-8 font-display text-xl text-ivory">{activeInfo.title}</h3>
              <div className="mt-3 space-y-3">
                <p className="font-editorial text-[17px] leading-relaxed text-ivory/85">{activeInfo.body}</p>
                {activeInfo.context && (
                  <div className="border-l-2 border-gold/50 pl-4">
                    <div className="mb-1 flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-beige">
                      <ScrollText size={12} /> Contexto
                    </div>
                    <p className="font-editorial text-[15px] italic leading-relaxed text-beige/90">
                      {activeInfo.context}
                    </p>
                  </div>
                )}
              </div>
              <button
                onClick={listen}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-sm border border-gold/50 bg-coffee/50 px-4 py-3 font-display text-xs uppercase tracking-[0.25em] text-gold transition hover:bg-gold/15"
              >
                <Volume2 size={15} />
                Escuchar narración
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
