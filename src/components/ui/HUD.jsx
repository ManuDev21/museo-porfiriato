import { useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import {
  Home, Clock3, Users, Images, GraduationCap, Volume2, VolumeX,
  Map, Play, Square, Menu, X,
} from 'lucide-react'
import { useMuseumStore } from '../../store/museumStore'
import { stopSpeaking } from '../../utils/speak'
import { rooms } from '../../data/rooms'

const linkCls =
  'gold-frame flex h-10 items-center gap-2 rounded-full bg-coal/80 px-4 text-xs uppercase tracking-[0.2em] text-gold backdrop-blur transition hover:bg-coffee'

export default function HUD({ inMuseum = true }) {
  const { roomId } = useParams()
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const { soundOn, toggleSound, setActiveInfo, tourActive, setTour } = useMuseumStore()

  const room = rooms.find((r) => r.id === roomId)
  const is3D = pathname.startsWith('/museum')

  if (!inMuseum && !is3D) return null

  const toggleTour = () => {
    if (tourActive) {
      setTour({ tourActive: false, tourCaption: null })
      stopSpeaking()
    } else {
      setActiveInfo(null)
      setTour({ tourActive: true, tourCaption: null })
    }
  }

  const go = (to) => {
    setOpen(false)
    navigate(to)
  }

  const navItems = [
    is3D && { to: '/museum', label: 'Vestíbulo', icon: Map },
    pathname === '/museum' && { action: toggleTour, label: tourActive ? 'Finalizar recorrido' : 'Iniciar recorrido', icon: tourActive ? Square : Play },
    { to: '/timeline', label: 'Línea de tiempo', icon: Clock3 },
    { to: '/characters', label: 'Personajes', icon: Users },
    { to: '/gallery', label: 'Galería', icon: Images },
    { to: '/quiz', label: 'Evaluación', icon: GraduationCap },
  ].filter(Boolean)

  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 z-30 p-3 sm:p-6">
      <div className="flex items-start justify-between gap-2">
        {/* izquierda: home + menú móvil + enlaces desktop */}
        <div className="pointer-events-auto flex items-center gap-2">
          <Link
            to="/"
            className="gold-frame flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-coal/80 text-gold backdrop-blur transition hover:bg-coffee"
            aria-label="Inicio"
            onClick={() => setOpen(false)}
          >
            <Home size={17} />
          </Link>

          {/* enlaces desktop */}
          <div className="hidden items-center gap-2 lg:flex">
            {navItems.map((item, i) =>
              item.to ? (
                <Link key={i} to={item.to} className={linkCls} onClick={() => setOpen(false)}>
                  <item.icon size={15} /> {item.label}
                </Link>
              ) : (
                <button key={i} onClick={item.action} className={linkCls}>
                  <item.icon size={15} /> {item.label}
                </button>
              )
            )}
          </div>

          {/* botón menú móvil/tablet */}
          <button
            onClick={() => setOpen((o) => !o)}
            className="gold-frame flex h-10 items-center gap-2 rounded-full bg-coal/80 px-4 text-xs uppercase tracking-[0.2em] text-gold backdrop-blur transition hover:bg-coffee lg:hidden"
            aria-label="Menú"
            aria-expanded={open}
          >
            {open ? <X size={16} /> : <Menu size={16} />}
            Menú
          </button>
        </div>

        {/* derecha: chip de sala + sonido */}
        <div className="pointer-events-auto flex items-center gap-2">
          {is3D && room && (
            <div className="gold-frame hidden rounded-full bg-coal/80 px-4 py-2 text-center backdrop-blur sm:block">
              <div className="text-[9px] uppercase tracking-[0.3em] text-gold">Sala {room.number}</div>
              <div className="max-w-[140px] truncate font-display text-xs text-ivory">{room.title}</div>
            </div>
          )}
          {is3D && room && (
            <div className="gold-frame rounded-full bg-coal/80 px-3 py-2 text-center backdrop-blur sm:hidden">
              <div className="text-[9px] uppercase tracking-[0.2em] text-gold">Sala {room.number}</div>
            </div>
          )}
          <button
            onClick={toggleSound}
            className="gold-frame flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-coal/80 text-gold backdrop-blur transition hover:bg-coffee"
            aria-label={soundOn ? 'Silenciar' : 'Activar sonido'}
          >
            {soundOn ? <Volume2 size={17} /> : <VolumeX size={17} />}
          </button>
        </div>
      </div>

      {/* menú desplegable móvil con blur */}
      {open && (
        <div className="pointer-events-auto absolute left-3 right-3 top-[calc(100%+8px)] lg:hidden">
          <div className="gold-frame overflow-hidden rounded-md bg-coal/85 backdrop-blur-xl">
            <div className="border-b border-gold/25 px-4 py-3">
              <div className="font-display text-xs uppercase tracking-[0.3em] text-gold">Museo del Porfiriato</div>
              <div className="font-editorial text-sm italic text-beige">1876 — 1911</div>
            </div>
            <nav className="flex flex-col p-2">
              {navItems.map((item, i) =>
                item.to ? (
                  <button
                    key={i}
                    onClick={() => go(item.to)}
                    className="flex items-center gap-3 rounded-sm px-4 py-3.5 text-left font-editorial text-lg text-ivory/90 transition hover:bg-gold/10 hover:text-ivory"
                  >
                    <item.icon size={18} className="text-gold" /> {item.label}
                  </button>
                ) : (
                  <button
                    key={i}
                    onClick={() => {
                      setOpen(false)
                      item.action()
                    }}
                    className="flex items-center gap-3 rounded-sm px-4 py-3.5 text-left font-editorial text-lg text-ivory/90 transition hover:bg-gold/10 hover:text-ivory"
                  >
                    <item.icon size={18} className="text-gold" /> {item.label}
                  </button>
                )
              )}
            </nav>
          </div>
        </div>
      )}
    </div>
  )
}
