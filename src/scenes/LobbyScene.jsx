import { Suspense, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { useNavigate } from 'react-router-dom'
import * as THREE from 'three'
import { MuseumShell, useFirstPerson, Portal, Sculpture, Sconce, Candelabra } from './MuseumKit'
import { rooms, lobbyInfo } from '../data/rooms'
import { useMuseumStore } from '../store/museumStore'
import { speak, stopSpeaking } from '../utils/speak'
import InfoBalloon from '../components/ui/InfoBalloon'
import HUD from '../components/ui/HUD'
import TouchControls from '../components/ui/TouchControls'
import ErrorBoundary from '../components/ui/ErrorBoundary'

const W = 30
const D = 22

const north = rooms.slice(0, 3)
const south = rooms.slice(3)

// Waypoints del recorrido guiado: [posición de cámara, punto de mira, pie]
const TOUR_STOPS = [
  { pos: [0, 1.7, 13], look: [0, 2.2, 0], caption: 'Vestíbulo del Museo del Porfiriato. Siete salas le esperan.' },
  ...north.map((r, i) => ({
    pos: [-8 + i * 8, 1.7, -D / 2 + 3.4],
    look: [-8 + i * 8, 2.2, -D / 2],
    caption: `Sala ${r.number}: ${r.title}. ${r.period}.`,
    room: r.id,
  })),
  ...south.map((r, i) => ({
    pos: [-10.5 + i * 7, 1.7, D / 2 - 3.4],
    look: [-10.5 + i * 7, 2.2, D / 2],
    caption: `Sala ${r.number}: ${r.title}. ${r.period}.`,
    room: r.id,
  })),
  { pos: [0, 1.7, 2], look: [0, 3, 0], caption: 'Este monumento resume la era: orden y progreso, 1876-1911.' },
]

function TourRig() {
  const tourActive = useMuseumStore((s) => s.tourActive)
  const soundOn = useMuseumStore((s) => s.soundOn)
  const setTour = useMuseumStore((s) => s.setTour)
  const step = useRef(0)
  const pauseUntil = useRef(0)
  const wasActive = useRef(false)
  const tmpPos = useRef(new THREE.Vector3())
  const tmpLook = useRef(new THREE.Vector3())

  useFrame((state) => {
    if (!tourActive) {
      if (wasActive.current) {
        wasActive.current = false
        step.current = 0
        setTour({ tourCaption: null })
      }
      return
    }
    wasActive.current = true
    const stop = TOUR_STOPS[step.current]
    if (!stop) {
      setTour({ tourActive: false, tourCaption: null })
      stopSpeaking()
      return
    }

    tmpPos.current.set(...stop.pos)
    tmpLook.current.set(...stop.look)
    const cam = state.camera
    cam.position.lerp(tmpPos.current, 0.035)
    cam.lookAt(tmpLook.current)

    const dist = cam.position.distanceTo(tmpPos.current)
    const now = performance.now()
    if (dist < 0.45 && now > pauseUntil.current) {
      // mostrar caption + narrar
      setTour({ tourCaption: stop.caption })
      if (soundOn) speak(stop.caption)
      pauseUntil.current = now + 4200
      step.current += 1
      if (step.current >= TOUR_STOPS.length) {
        setTimeout(() => setTour({ tourActive: false, tourCaption: null }), 4200)
      }
    }
  })
  return null
}

function LobbyMonument({ onOpen }) {
  return (
    <group>
      <mesh position={[0, 0.4, 0]} castShadow>
        <cylinderGeometry args={[1.6, 1.9, 0.8, 8]} />
        <meshStandardMaterial color="#3a2f22" roughness={0.7} />
      </mesh>
      <mesh position={[0, 1.6, 0]} castShadow>
        <cylinderGeometry args={[0.5, 0.7, 1.6, 8]} />
        <meshStandardMaterial color="#c9b48a" roughness={0.5} metalness={0.3} />
      </mesh>
      <mesh
        position={[0, 2.75, 0]}
        onClick={(e) => {
          e.stopPropagation()
          onOpen()
        }}
        onPointerOver={(e) => {
          e.stopPropagation()
          document.body.style.cursor = 'pointer'
        }}
        onPointerOut={() => (document.body.style.cursor = 'default')}
      >
        <sphereGeometry args={[0.35, 20, 20]} />
        <meshStandardMaterial color="#B99A62" metalness={0.8} roughness={0.25} emissive="#B99A62" emissiveIntensity={0.4} />
      </mesh>
    </group>
  )
}

// Orb del tour: componente aislado para que activarlo no re-renderice el escenario
function TourOrb() {
  const tourActive = useMuseumStore((s) => s.tourActive)
  const setTour = useMuseumStore((s) => s.setTour)
  if (tourActive) return null
  return (
    <mesh
      position={[3.5, 1.2, 9]}
      onClick={(e) => {
        e.stopPropagation()
        setTour({ tourActive: true, tourCaption: null })
      }}
      onPointerOver={(e) => {
        e.stopPropagation()
        document.body.style.cursor = 'pointer'
      }}
      onPointerOut={() => (document.body.style.cursor = 'default')}
    >
      <sphereGeometry args={[0.3, 20, 20]} />
      <meshStandardMaterial color="#34483C" emissive="#B99A62" emissiveIntensity={0.5} roughness={0.4} />
    </mesh>
  )
}

function LobbyInner() {
  const navigate = useNavigate()
  const { setActiveInfo } = useMuseumStore()
  useFirstPerson({ width: W, depth: D }, () => {
    const s = useMuseumStore.getState()
    if (s.activeInfo) s.setActiveInfo(null)
    else navigate('/')
  })

  return (
    <>
      <MuseumShell width={W} depth={D} height={7} />
      <TourRig />
      {/* esculturas del vestíbulo */}
      <Sculpture position={[-7.5, 0, 3.5]} variant="obelisk" />
      <Sculpture position={[7.5, 0, -1]} variant="bust" rotationY={-0.6} />
      <Sculpture position={[-8.5, 0, -7]} variant="knot" scale={0.9} />
      <Sculpture position={[8.5, 0, 6]} variant="figure" rotationY={2.4} />
      {/* iluminación: lámparas de pared y candelabros */}
      <Sconce position={[-4, 3.4, -D / 2 + 0.12]} />
      <Sconce position={[4, 3.4, -D / 2 + 0.12]} />
      <Sconce position={[-7, 3.4, D / 2 - 0.12]} rotationY={Math.PI} />
      <Sconce position={[7, 3.4, D / 2 - 0.12]} rotationY={Math.PI} />
      <Candelabra position={[-3.2, 0, 4.5]} />
      <Candelabra position={[3.2, 0, 4.5]} />
      <LobbyMonument onOpen={() => setActiveInfo({ id: 'lobby', title: lobbyInfo.title, body: lobbyInfo.body })} />

      {north.map((r, i) => (
        <Portal
          key={r.id}
          position={[-8 + i * 8, 0, -D / 2 + 0.15]}
          label={{ room: `Sala ${r.number}`, title: r.title }}
          to={`/museum/room/${r.id}`}
          onNavigate={navigate}
        />
      ))}
      {south.map((r, i) => (
        <Portal
          key={r.id}
          position={[-10.5 + i * 7, 0, D / 2 - 0.15]}
          rotationY={Math.PI}
          label={{ room: `Sala ${r.number}`, title: r.title }}
          to={`/museum/room/${r.id}`}
          onNavigate={navigate}
        />
      ))}

      <TourOrb />
    </>
  )
}

function TourCaption() {
  const tourActive = useMuseumStore((s) => s.tourActive)
  const tourCaption = useMuseumStore((s) => s.tourCaption)
  if (!tourActive || !tourCaption) return null
  return (
    <div className="pointer-events-none absolute bottom-24 left-1/2 z-20 w-[min(90vw,560px)] -translate-x-1/2 text-center">
      <p className="gold-frame rounded-sm bg-coal/85 px-6 py-4 font-editorial text-lg italic leading-relaxed text-ivory backdrop-blur">
        {tourCaption}
      </p>
    </div>
  )
}

export default function LobbyScene() {
  return (
    <div className="relative h-full w-full" style={{ touchAction: 'none' }}>
      <ErrorBoundary>
        <Canvas
          shadows
          camera={{ fov: 70, near: 0.1, far: 100, position: [0, 1.7, 13] }}
          gl={{ antialias: true, powerPreference: 'high-performance' }}
          dpr={[1, 1.75]}
        >
          <color attach="background" args={['#0e0c0a']} />
          <fog attach="fog" args={['#0e0c0a', 12, 40]} />
          <Suspense fallback={null}>
            <LobbyInner />
          </Suspense>
        </Canvas>
      </ErrorBoundary>
      <HUD />
      <InfoBalloon />
      <TouchControls />
      <TourCaption />
      <div className="pointer-events-none absolute bottom-5 left-1/2 z-20 hidden -translate-x-1/2 whitespace-nowrap rounded-full border border-gold/30 bg-coal/70 px-5 py-2 text-[11px] uppercase tracking-[0.25em] text-beige backdrop-blur sm:block">
        WASD moverse · Arrastrar para mirar · Clic en las puertas
      </div>
    </div>
  )
}
