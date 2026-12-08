import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { Home, Clock3, Users, Images, GraduationCap, Volume2, VolumeX, Map, Play, Square } from 'lucide-react'
import { useMuseumStore } from '../../store/museumStore'
import { stopSpeaking } from '../../utils/speak'
import { rooms } from '../../data/rooms'

export default function HUD({ inMuseum = true }) {
  const { roomId } = useParams()
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { soundOn, toggleSound, setActiveInfo, tourActive, setTour } = useMuseumStore()

  const room = rooms.find((r) => r.id === roomId)
  const is3D = pathname.startsWith('/museum')

  if (!inMuseum && !is3D) return null

  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 z-30 flex items-start justify-between p-4 sm:p-6">
      <div className="pointer-events-auto flex items-center gap-3">
        <Link
          to="/"
          className="gold-frame flex h-10 w-10 items-center justify-center rounded-full bg-coal/80 text-gold backdrop-blur transition hover:bg-coffee"
          aria-label="Inicio"
        >
          <Home size={17} />
        </Link>
        {is3D && (
          <button
            onClick={() => navigate('/museum')}
            className="gold-frame flex h-10 items-center gap-2 rounded-full bg-coal/80 px-4 text-xs uppercase tracking-[0.2em] text-gold backdrop-blur transition hover:bg-coffee"
          >
            <Map size={15} /> Vestíbulo
          </button>
        )}
        <Link
          to="/timeline"
          className="gold-frame hidden h-10 items-center gap-2 rounded-full bg-coal/80 px-4 text-xs uppercase tracking-[0.2em] text-gold backdrop-blur transition hover:bg-coffee sm:flex"
        >
          <Clock3 size={15} /> Tiempo
        </Link>
        <Link
          to="/characters"
          className="gold-frame hidden h-10 items-center gap-2 rounded-full bg-coal/80 px-4 text-xs uppercase tracking-[0.2em] text-gold backdrop-blur transition hover:bg-coffee sm:flex"
        >
          <Users size={15} /> Personajes
        </Link>
        <Link
          to="/gallery"
          className="gold-frame hidden h-10 items-center gap-2 rounded-full bg-coal/80 px-4 text-xs uppercase tracking-[0.2em] text-gold backdrop-blur transition hover:bg-coffee md:flex"
        >
          <Images size={15} /> Galería
        </Link>
        <Link
          to="/quiz"
          className="gold-frame hidden h-10 items-center gap-2 rounded-full bg-coal/80 px-4 text-xs uppercase tracking-[0.2em] text-gold backdrop-blur transition hover:bg-coffee md:flex"
        >
          <GraduationCap size={15} /> Evaluación
        </Link>
      </div>

      <div className="pointer-events-auto flex items-center gap-3">
        {pathname === '/museum' && (
          <button
            onClick={() => {
              if (tourActive) {
                setTour({ tourActive: false, tourCaption: null })
                stopSpeaking()
              } else {
                setActiveInfo(null)
                setTour({ tourActive: true, tourCaption: null })
              }
            }}
            className={`gold-frame flex h-10 items-center gap-2 rounded-full px-4 text-xs uppercase tracking-[0.2em] backdrop-blur transition ${
              tourActive ? 'bg-gold/20 text-gold' : 'bg-coal/80 text-gold hover:bg-coffee'
            }`}
          >
            {tourActive ? <Square size={14} /> : <Play size={14} />}
            {tourActive ? 'Finalizar' : 'Recorrido'}
          </button>
        )}
        {is3D && room && (
          <div className="gold-frame rounded-full bg-coal/80 px-5 py-2.5 text-center backdrop-blur">
            <div className="text-[10px] uppercase tracking-[0.3em] text-gold">Sala {room.number}</div>
            <div className="font-display text-sm text-ivory">{room.title}</div>
          </div>
        )}
        <button
          onClick={() => {
            toggleSound()
            if (!soundOn) setActiveInfo(null)
          }}
          className="gold-frame flex h-10 w-10 items-center justify-center rounded-full bg-coal/80 text-gold backdrop-blur transition hover:bg-coffee"
          aria-label={soundOn ? 'Silenciar' : 'Activar sonido'}
        >
          {soundOn ? <Volume2 size={17} /> : <VolumeX size={17} />}
        </button>
      </div>
    </div>
  )
}
