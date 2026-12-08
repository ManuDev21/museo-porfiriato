import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { useNavigate, useParams } from 'react-router-dom'
import { useMuseumStore } from '../store/museumStore'
import { MuseumShell, useFirstPerson, Portal, Hotspot, Plinth, WallArt, Sculpture, Sconce, Candelabra } from './MuseumKit'
import { rooms } from '../data/rooms'
import { imageById, galleryImages } from '../data/gallery'
import InfoBalloon from '../components/ui/InfoBalloon'
import HUD from '../components/ui/HUD'
import TouchControls from '../components/ui/TouchControls'
import ErrorBoundary from '../components/ui/ErrorBoundary'

const W = 24
const D = 18

function RoomInner({ room, idx }) {
  const navigate = useNavigate()
  useFirstPerson({ width: W, depth: D }, () => {
    const s = useMuseumStore.getState()
    if (s.activeInfo) s.setActiveInfo(null)
    else navigate('/museum')
  })

  const plinths = room.hotspots.map((_, i) => {
    const n = room.hotspots.length
    const x = n === 1 ? 0 : -7 + (14 / (n - 1)) * i
    return [x, -D / 2 + 4.5]
  })

  const artworks = room.hotspots.map((h) => imageById[h.id]).filter(Boolean)

  const prev = rooms[idx - 1]
  const next = rooms[idx + 1]

  return (
    <>
      <MuseumShell width={W} depth={D} height={6} />

      {/* title plaque */}
      <group position={[0, 4.6, -D / 2 + 0.1]}>
        <mesh>
          <boxGeometry args={[6, 0.9, 0.12]} />
          <meshStandardMaterial color="#1c1712" roughness={0.8} />
        </mesh>
        <mesh position={[0, 0, 0.07]}>
          <planeGeometry args={[5.7, 0.75]} />
          <meshBasicMaterial color="#B99A62" transparent opacity={0.85} />
        </mesh>
      </group>

      {/* framed historical artworks on the north wall */}
      {artworks.map((src, i) => (
        <WallArt
          key={i}
          position={[-6 + i * 6, 3.1, -D / 2 + 0.12]}
          src={src}
          width={3.6}
          height={2.3}
        />
      ))}

      {/* additional artworks on side walls */}
      {[0, 1].map((i) => {
        const img = galleryImages[(idx * 2 + i) % galleryImages.length]
        return (
          <group key={`side-${i}`}>
            <WallArt
              position={[W / 2 - 0.12, 3, -5 + i * 10]}
              rotationY={-Math.PI / 2}
              src={img.src}
              width={2.8}
              height={1.9}
            />
            <WallArt
              position={[-W / 2 + 0.12, 3, -5 + i * 10]}
              rotationY={Math.PI / 2}
              src={galleryImages[(idx * 2 + i + 3) % galleryImages.length].src}
              width={2.8}
              height={1.9}
            />
          </group>
        )
      })}

      {/* sculptures */}
      <Sculpture position={[-W / 2 + 2.2, 0, -D / 2 + 3]} variant={idx % 2 === 0 ? 'bust' : 'figure'} rotationY={0.8} />
      <Sculpture position={[W / 2 - 2.2, 0, -D / 2 + 3]} variant={idx % 2 === 0 ? 'knot' : 'obelisk'} rotationY={-0.8} />

      {/* iluminación: lámparas y candelabros */}
      <Sconce position={[-W / 2 + 0.12, 3.2, -3]} rotationY={Math.PI / 2} />
      <Sconce position={[W / 2 - 0.12, 3.2, 3]} rotationY={-Math.PI / 2} />
      <Sconce position={[-6, 3.2, D / 2 - 0.12]} rotationY={Math.PI} />
      <Sconce position={[6, 3.2, D / 2 - 0.12]} rotationY={Math.PI} />
      <Candelabra position={[-2.8, 0, D / 2 - 2.5]} />
      <Candelabra position={[2.8, 0, D / 2 - 2.5]} />

      {room.hotspots.map((h, i) => (
        <group key={h.id}>
          <Plinth position={[plinths[i][0], 0, plinths[i][1]]} />
          <Hotspot position={plinths[i]} data={{ ...h, image: imageById[h.id] }} y={1.55} />
        </group>
      ))}

      <Portal
        position={[0, 0, D / 2 - 0.15]}
        rotationY={Math.PI}
        label={{ room: 'Vestíbulo', title: 'Regresar al museo' }}
        to="/museum"
        onNavigate={navigate}
      />
      {prev && (
        <Portal
          position={[-W / 2 + 0.15, 0, 0]}
          rotationY={Math.PI / 2}
          label={{ room: `Sala ${prev.number}`, title: prev.title }}
          to={`/museum/room/${prev.id}`}
          onNavigate={navigate}
        />
      )}
      {next && (
        <Portal
          position={[W / 2 - 0.15, 0, 0]}
          rotationY={-Math.PI / 2}
          label={{ room: `Sala ${next.number}`, title: next.title }}
          to={`/museum/room/${next.id}`}
          onNavigate={navigate}
        />
      )}
    </>
  )
}

export default function RoomScene() {
  const { roomId } = useParams()
  const idx = rooms.findIndex((r) => r.id === roomId)
  const room = rooms[idx]

  if (!room) return null

  return (
    <div className="relative h-full w-full" style={{ touchAction: 'none' }}>
      <ErrorBoundary>
        <Canvas
          shadows
          camera={{ fov: 68, near: 0.1, far: 100, position: [0, 1.7, D / 2 - 3] }}
          gl={{ antialias: true, powerPreference: 'high-performance' }}
          dpr={[1, 1.75]}
        >
          <color attach="background" args={['#0e0c0a']} />
          <fog attach="fog" args={['#0e0c0a', 10, 35]} />
          <Suspense fallback={null}>
            <RoomInner room={room} idx={idx} />
          </Suspense>
        </Canvas>
      </ErrorBoundary>
      <HUD />
      <InfoBalloon />
      <TouchControls />
      <div className="pointer-events-none absolute bottom-5 left-1/2 z-20 hidden -translate-x-1/2 whitespace-nowrap rounded-full border border-gold/30 bg-coal/70 px-5 py-2 text-[11px] uppercase tracking-[0.25em] text-beige backdrop-blur sm:block">
        {room.period} · Acérquese a los puntos dorados
      </div>
    </div>
  )
}
