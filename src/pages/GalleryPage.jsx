import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, MapPin } from 'lucide-react'
import PageShell from '../components/ui/PageShell'
import { galleryImages } from '../data/gallery'

export default function GalleryPage() {
  const [lightbox, setLightbox] = useState(null)
  const navigate = useNavigate()

  const open = (i) => setLightbox(i)
  const close = () => setLightbox(null)
  const step = (d) => setLightbox((i) => (i + d + galleryImages.length) % galleryImages.length)

  return (
    <PageShell title="Galería histórica" subtitle="Fotografías reales de época · Dominio público" wide>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {galleryImages.map((img, i) => (
          <motion.figure
            key={img.src}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08, duration: 0.5 }}
            className="gold-frame group cursor-pointer overflow-hidden rounded-sm bg-coffee/50"
            onClick={() => open(i)}
          >
            <div className="relative h-52 overflow-hidden">
              <img
                src={img.src}
                alt={img.title}
                className="h-full w-full object-cover sepia-[0.3] transition duration-700 group-hover:scale-105 group-hover:sepia-0"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-coal/80 via-transparent to-transparent" />
            </div>
            <figcaption className="p-4">
              <div className="font-display text-sm text-ivory">{img.title}</div>
              <div className="mt-1 font-editorial text-sm italic leading-snug text-beige/80">{img.desc}</div>
              <div className="mt-2 flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-gold/60">
                <span>{img.credit}</span>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    navigate(`/museum/room/${img.room}`)
                  }}
                  className="flex items-center gap-1 text-gold transition hover:text-ivory"
                >
                  <MapPin size={10} /> Ver sala
                </button>
              </div>
            </figcaption>
          </motion.figure>
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-coal/95 p-4 backdrop-blur-sm"
            onClick={close}
          >
            <button
              onClick={close}
              className="absolute right-5 top-5 rounded-full border border-gold/40 p-2 text-gold transition hover:bg-gold/10"
              aria-label="Cerrar"
            >
              <X size={20} />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation()
                step(-1)
              }}
              className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full border border-gold/40 p-2 text-gold transition hover:bg-gold/10"
              aria-label="Anterior"
            >
              <ChevronLeft size={22} />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation()
                step(1)
              }}
              className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full border border-gold/40 p-2 text-gold transition hover:bg-gold/10"
              aria-label="Siguiente"
            >
              <ChevronRight size={22} />
            </button>

            <motion.figure
              key={lightbox}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35 }}
              className="gold-frame max-w-4xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={galleryImages[lightbox].src}
                alt={galleryImages[lightbox].title}
                className="max-h-[70vh] w-full object-contain"
              />
              <figcaption className="bg-coffee/80 p-5">
                <div className="font-display text-lg text-ivory">{galleryImages[lightbox].title}</div>
                <p className="mt-1 font-editorial text-base italic text-beige/90">
                  {galleryImages[lightbox].desc}
                </p>
                <div className="mt-2 text-[10px] uppercase tracking-[0.25em] text-gold/60">
                  {galleryImages[lightbox].credit}
                </div>
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </PageShell>
  )
}
