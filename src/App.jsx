import { useEffect } from 'react'
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { useMuseumStore } from './store/museumStore'
import { stopSpeaking } from './utils/speak'
import WelcomePage from './pages/WelcomePage'
import AboutPage from './pages/AboutPage'
import TimelinePage from './pages/TimelinePage'
import CharactersPage from './pages/CharactersPage'
import GalleryPage from './pages/GalleryPage'
import QuizPage from './pages/QuizPage'
import LobbyScene from './scenes/LobbyScene'
import RoomScene from './scenes/RoomScene'

function AnimatedRoutes() {
  const location = useLocation()

  // Al cambiar de sala/página se detiene el tour, la narración y el cuadro informativo
  useEffect(() => {
    const store = useMuseumStore.getState()
    store.setTour({ tourActive: false, tourCaption: null })
    store.setActiveInfo(null)
    stopSpeaking()
  }, [location.pathname])
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5, ease: 'easeInOut' }}
        className="h-full w-full"
      >
        <Routes location={location}>
          <Route path="/" element={<WelcomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/timeline" element={<TimelinePage />} />
          <Route path="/characters" element={<CharactersPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/quiz" element={<QuizPage />} />
          <Route path="/museum" element={<LobbyScene />} />
          <Route path="/museum/room/:roomId" element={<RoomScene />} />
          <Route path="*" element={<WelcomePage />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <HashRouter>
      <div className="h-full w-full bg-coal">
        <AnimatedRoutes />
      </div>
    </HashRouter>
  )
}
