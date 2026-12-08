import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import PageShell from '../components/ui/PageShell'

const sections = [
  {
    title: 'El contexto',
    body: 'México salía de décadas de guerra: la Guerra de Reforma (1858-1861), la intervención francesa (1862-1867) y la restauración de la República. El país necesitaba estabilidad, pero la paz se logró a costa de la democracia.',
  },
  {
    title: 'El ascenso',
    body: 'En 1876, Porfirio Díaz se levantó con el Plan de Tuxtepec contra Sebastián Lerdo de Tejada. Su lema —«sufragio efectivo, no reelección»— se convertiría en la mayor ironía del periodo: gobernaría veinticinco años consecutivos.',
  },
  {
    title: 'La modernización',
    body: 'El país creció: los ferrocarriles pasaron de 650 a más de 19,000 km, la inversión extranjera inundó la minería y la industria, y las ciudades se transformaron con arquitectura europea. El lema oficial era «Orden y Progreso».',
  },
  {
    title: 'La otra cara',
    body: 'El crecimiento benefició a una élite. La tierra se concentró en haciendas, los trabajadores enfrentaban jornadas extenuantes y los opositores eran reprimidos. Las huelgas de Cananea (1906) y Río Blanco (1907) mostraron el descontento.',
  },
  {
    title: 'El fin',
    body: 'En 1910, Francisco I. Madero convocó a la Revolución con el Plan de San Luis. Díaz renunció en 1911 tras los Tratados de Ciudad Juárez y se exilió en Francia. El Porfiriato terminó, pero la Revolución apenas comenzaba.',
  },
]

export default function AboutPage() {
  return (
    <PageShell title="Conocer el Porfiriato" subtitle="1876 — 1911 · Una era de contradicciones">
      <div className="space-y-8">
        {sections.map((s, i) => (
          <motion.article
            key={s.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.12, duration: 0.6 }}
            className="gold-frame rounded-sm bg-coffee/40 p-6 backdrop-blur-sm sm:p-8"
          >
            <div className="mb-2 flex items-center gap-3">
              <span className="font-display text-sm text-gold">{String(i + 1).padStart(2, '0')}</span>
              <h2 className="font-display text-xl text-ivory">{s.title}</h2>
            </div>
            <p className="font-editorial text-lg leading-relaxed text-ivory/85">{s.body}</p>
          </motion.article>
        ))}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="pt-4 text-center"
        >
          <Link
            to="/museum"
            className="glow-gold inline-block rounded-sm border border-gold/60 bg-coffee/60 px-8 py-4 font-display text-sm uppercase tracking-[0.3em] text-ivory transition hover:bg-coffee"
          >
            Entrar al museo 3D
          </Link>
          <p className="mt-4 text-xs text-beige/60">
            Para profundizar: INAH · Archivo General de la Nación · Hemeroteca Nacional de México · UNAM
          </p>
        </motion.div>
      </div>
    </PageShell>
  )
}
