import { motion } from 'framer-motion'

export default function PageShell({ title, subtitle, children, wide = false }) {
  return (
    <div className="relative h-full w-full overflow-y-auto bg-coal">
      <div
        className="pointer-events-none fixed inset-0 opacity-50"
        style={{
          background:
            'radial-gradient(ellipse at 50% -10%, rgba(185,154,98,0.18), transparent 55%), radial-gradient(ellipse at 100% 100%, rgba(52,72,60,0.25), transparent 50%)',
        }}
      />
      <div className={`relative mx-auto px-6 py-10 sm:px-10 ${wide ? 'max-w-6xl' : 'max-w-4xl'}`}>
        <motion.header
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-10 text-center"
        >
          <div className="mx-auto mb-4 h-px w-24 bg-gradient-to-r from-transparent via-gold to-transparent" />
          <h1 className="font-display text-3xl font-bold text-ivory sm:text-4xl">{title}</h1>
          {subtitle && <p className="mt-3 font-editorial text-lg italic text-beige">{subtitle}</p>}
          <div className="mx-auto mt-4 h-px w-24 bg-gradient-to-r from-transparent via-gold to-transparent" />
        </motion.header>
        {children}
      </div>
    </div>
  )
}
