import { useRef, useEffect, useMemo, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Billboard, useTexture } from '@react-three/drei'
import * as THREE from 'three'
import { useMuseumStore } from '../store/museumStore'

const GOLD = '#B99A62'
const MARBLE = '#E9E0CD'
const WOOD = '#382B20'

// Vector de movimiento para joystick táctil: { x: -1..1 (strafe), y: -1..1 (forward) }
export const moveInput = { x: 0, y: 0 }

/* ---------------- First-person controls ---------------- */
export function useFirstPerson(bounds, onExit) {
  const wasTouring = useRef(false)
  const keys = useRef({})
  const yaw = useRef(0)
  const pitch = useRef(0)
  const dragging = useRef(false)
  const pending = useRef(null)
  const last = useRef({ x: 0, y: 0 })
  const pos = useRef(new THREE.Vector3(0, 1.7, bounds.depth / 2 - 3))

  useEffect(() => {
    const down = (e) => {
      if (e.target.closest && e.target.closest('button, a, input, [data-ui]')) return
      pending.current = { x: e.clientX, y: e.clientY }
    }
    const move = (e) => {
      if (pending.current) {
        const dx0 = e.clientX - pending.current.x
        const dy0 = e.clientY - pending.current.y
        if (Math.hypot(dx0, dy0) < 9) return // clic simple, no arrastre
        dragging.current = true
        pending.current = null
        last.current = { x: e.clientX, y: e.clientY }
        return
      }
      if (!dragging.current) return
      const dx = e.clientX - last.current.x
      const dy = e.clientY - last.current.y
      last.current = { x: e.clientX, y: e.clientY }
      yaw.current -= dx * 0.0045
      pitch.current = Math.max(-1.2, Math.min(1.2, pitch.current - dy * 0.0045))
    }
    const up = () => {
      dragging.current = false
      pending.current = null
    }
    const key = (e, v) => {
      keys.current[e.code] = v
      if (e.code === 'Escape') onExit?.()
    }
    const kd = (e) => key(e, true)
    const ku = (e) => key(e, false)
    window.addEventListener('pointerdown', down)
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    window.addEventListener('pointercancel', up)
    window.addEventListener('keydown', kd)
    window.addEventListener('keyup', ku)
    return () => {
      window.removeEventListener('pointerdown', down)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
      window.removeEventListener('pointercancel', up)
      window.removeEventListener('keydown', kd)
      window.removeEventListener('keyup', ku)
    }
  }, [bounds, onExit])

  useFrame((state, dt) => {
    if (useMuseumStore.getState().tourActive) {
      wasTouring.current = true
      return // el recorrido guiado controla la cámara
    }
    if (wasTouring.current) {
      // sincronizar el punto de control con donde quedó la cámara del tour
      wasTouring.current = false
      pos.current.copy(state.camera.position)
      const dir = state.camera.getWorldDirection(new THREE.Vector3())
      yaw.current = Math.atan2(-dir.x, -dir.z)
      pitch.current = Math.asin(THREE.MathUtils.clamp(dir.y, -1, 1))
    }
    const k = keys.current
    const speed = (k.ShiftLeft || k.ShiftRight ? 6 : 3.2) * dt
    const f = new THREE.Vector3(-Math.sin(yaw.current), 0, -Math.cos(yaw.current))
    const r = new THREE.Vector3(-f.z, 0, f.x)
    const move = new THREE.Vector3()
    if (k.KeyW || k.ArrowUp) move.add(f)
    if (k.KeyS || k.ArrowDown) move.sub(f)
    if (k.KeyA || k.ArrowLeft) move.sub(r)
    if (k.KeyD || k.ArrowRight) move.add(r)
    // joystick virtual (táctil)
    if (moveInput.y !== 0) move.addScaledVector(f, moveInput.y)
    if (moveInput.x !== 0) move.addScaledVector(r, moveInput.x)
    if (move.lengthSq() > 0) {
      move.normalize().multiplyScalar(speed)
      pos.current.add(move)
    }
    const mx = bounds.width / 2 - 1.2
    const mz = bounds.depth / 2 - 1.2
    pos.current.x = Math.max(-mx, Math.min(mx, pos.current.x))
    pos.current.z = Math.max(-mz, Math.min(mz, pos.current.z))
    state.camera.position.copy(pos.current)
    state.camera.rotation.order = 'YXZ'
    state.camera.rotation.y = yaw.current
    state.camera.rotation.x = pitch.current
  })

  return { pos }
}

/* ---------------- Museum shell ---------------- */
export function MuseumShell({ width = 26, depth = 18, height = 6 }) {
  const wallMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#2b2118', roughness: 0.9 }),
    []
  )
  const floorMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#3a2f22', roughness: 0.35, metalness: 0.1 }),
    []
  )
  const ceilMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#171614', roughness: 1 }),
    []
  )
  const colMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: MARBLE, roughness: 0.6 }),
    []
  )

  const columns = []
  const n = Math.max(2, Math.floor(width / 6))
  for (let i = 0; i <= n; i++) {
    const x = -width / 2 + (i / n) * width
    columns.push(
      <group key={`c${i}`} position={[x, 0, -depth / 2 + 1.4]}>
        <mesh position={[0, height / 2, 0]} material={colMat} castShadow>
          <cylinderGeometry args={[0.28, 0.34, height, 12]} />
        </mesh>
        <mesh position={[0, height - 0.25, 0]} material={colMat}>
          <boxGeometry args={[0.8, 0.5, 0.8]} />
        </mesh>
        <mesh position={[0, 0.25, 0]} material={colMat}>
          <boxGeometry args={[0.8, 0.5, 0.8]} />
        </mesh>
      </group>
    )
  }

  return (
    <group>
      {/* floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} material={floorMat} receiveShadow>
        <planeGeometry args={[width, depth]} />
      </mesh>
      {/* carpet runner */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
        <planeGeometry args={[2.4, depth - 2]} />
        <meshStandardMaterial color={WOOD} roughness={0.8} />
      </mesh>
      {/* ceiling */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, height, 0]} material={ceilMat}>
        <planeGeometry args={[width, depth]} />
      </mesh>
      {/* walls */}
      <mesh position={[0, height / 2, -depth / 2]} material={wallMat}>
        <planeGeometry args={[width, height]} />
      </mesh>
      <mesh position={[0, height / 2, depth / 2]} rotation={[0, Math.PI, 0]} material={wallMat}>
        <planeGeometry args={[width, height]} />
      </mesh>
      <mesh position={[-width / 2, height / 2, 0]} rotation={[0, Math.PI / 2, 0]} material={wallMat}>
        <planeGeometry args={[depth, height]} />
      </mesh>
      <mesh position={[width / 2, height / 2, 0]} rotation={[0, -Math.PI / 2, 0]} material={wallMat}>
        <planeGeometry args={[depth, height]} />
      </mesh>
      {/* gold picture rail */}
      <mesh position={[0, height * 0.62, -depth / 2 + 0.02]}>
        <boxGeometry args={[width - 1, 0.06, 0.06]} />
        <meshStandardMaterial color={GOLD} metalness={0.7} roughness={0.3} />
      </mesh>
      {columns}
      {/* warm lights */}
      <ambientLight intensity={0.35} color="#ffe8c4" />
      <hemisphereLight intensity={0.3} color="#ffe9c9" groundColor="#2b2118" />
      <pointLight position={[0, height - 0.8, 0]} intensity={60} distance={20} color="#ffd9a0" castShadow />
      <pointLight position={[-width / 4, height - 1.5, -depth / 4]} intensity={25} distance={14} color="#ffe9c9" />
      <pointLight position={[width / 4, height - 1.5, depth / 4]} intensity={25} distance={14} color="#ffe9c9" />
    </group>
  )
}

/* ---------------- 3D text label (canvas texture, sin Html/DOM) ---------------- */
function makeLabelTexture(lines, { w = 1024, h = 256 } = {}) {
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')
  // fondo
  ctx.fillStyle = 'rgba(23,22,20,0.92)'
  roundRect(ctx, 4, 4, w - 8, h - 8, 18)
  ctx.fill()
  // borde dorado
  ctx.strokeStyle = 'rgba(185,154,98,0.8)'
  ctx.lineWidth = 5
  roundRect(ctx, 8, 8, w - 16, h - 16, 14)
  ctx.stroke()
  // texto
  ctx.fillStyle = '#B99A62'
  ctx.font = `600 ${Math.round(h * 0.16)}px Cinzel, serif`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  const [title, sub] = lines
  if (sub) {
    ctx.fillText(title.toUpperCase(), w / 2, h * 0.34)
    ctx.fillStyle = '#E9E0CD'
    ctx.font = `500 ${Math.round(h * 0.15)}px Cinzel, serif`
    ctx.fillText(sub, w / 2, h * 0.68)
  } else {
    ctx.fillText(title.toUpperCase(), w / 2, h / 2)
  }
  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 4
  return tex
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + w, y, x + w, y + h, r)
  ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r)
  ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath()
}

export function Label3D({ lines, position, size = [4.4, 1.1], opacity = 1 }) {
  const texture = useMemo(() => makeLabelTexture(lines), [lines[0], lines[1]]) // eslint-disable-line react-hooks/exhaustive-deps
  const aspect = size[0] / size[1]
  const h = size[1]
  const w = h * aspect
  return (
    <Billboard position={position}>
      <mesh renderOrder={10}>
        <planeGeometry args={[w, h]} />
        <meshBasicMaterial map={texture} transparent opacity={opacity} depthWrite={false} side={THREE.DoubleSide} />
      </mesh>
    </Billboard>
  )
}

/* ---------------- Door portal ---------------- */
export function Portal({ position, rotationY = 0, label, to, onNavigate }) {
  const hover = useRef(false)
  const group = useRef()
  const near = useRef(false)
  const transitioning = useRef(false)
  const [showHint, setShowHint] = useState(false)
  const { camera } = useThree()
  const tmp = useMemo(() => new THREE.Vector3(), [])

  // proximidad: "Presiona E", flecha y auto-navegación al cruzar el umbral
  useFrame(() => {
    if (!group.current) return
    group.current.getWorldPosition(tmp)
    const d = Math.hypot(camera.position.x - tmp.x, camera.position.z - tmp.z)
    const n = d < 3.2
    if (n !== near.current) {
      near.current = n
      setShowHint(n)
    }
    // caminar a través de la puerta = cambiar de sala
    if (d < 1.9 && !transitioning.current) {
      transitioning.current = true
      onNavigate?.(to)
    }
  })

  useEffect(() => {
    const h = (e) => {
      if (e.code === 'KeyE' && near.current) onNavigate?.(to)
    }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [to, onNavigate])

  return (
    <group ref={group} position={position} rotation={[0, rotationY, 0]}>
      {/* frame */}
      <mesh position={[-1.3, 2.1, 0]}>
        <boxGeometry args={[0.35, 4.2, 0.5]} />
        <meshStandardMaterial color={GOLD} metalness={0.6} roughness={0.35} />
      </mesh>
      <mesh position={[1.3, 2.1, 0]}>
        <boxGeometry args={[0.35, 4.2, 0.5]} />
        <meshStandardMaterial color={GOLD} metalness={0.6} roughness={0.35} />
      </mesh>
      <mesh position={[0, 4.35, 0]}>
        <boxGeometry args={[3, 0.4, 0.5]} />
        <meshStandardMaterial color={GOLD} metalness={0.6} roughness={0.35} />
      </mesh>
      {/* glowing door (visual) */}
      <mesh position={[0, 2, -0.06]}>
        <planeGeometry args={[2.25, 4]} />
        <meshBasicMaterial color="#0d0b09" side={THREE.DoubleSide} />
      </mesh>
      {/* área de clic invisible, más grande que la puerta */}
      <mesh
        position={[0, 2, -0.04]}
        onClick={(e) => {
          e.stopPropagation()
          onNavigate?.(to)
        }}
        onPointerOver={(e) => {
          e.stopPropagation()
          hover.current = true
          document.body.style.cursor = 'pointer'
        }}
        onPointerOut={() => {
          hover.current = false
          document.body.style.cursor = 'default'
        }}
      >
        <planeGeometry args={[3.1, 4.5]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} side={THREE.DoubleSide} />
      </mesh>
      <PortalGlow position={[0, 2, 0.02]} active={hover} />
      <Label3D
        position={[0, 4.95, 0.1]}
        lines={[label.room, label.title]}
        size={[5, 1.1]}
      />
      <DoorArrow position={[0, 0, 1.15]} />
      {showHint && (
        <Label3D position={[0, 5.7, 0.1]} lines={['Presiona E o camina hacia la puerta']} size={[3.6, 0.5]} />
      )}
    </group>
  )
}

/* ---------------- Animated arrow above doors ---------------- */
function DoorArrow({ position }) {
  const ref = useRef()
  useFrame(({ clock }) => {
    if (!ref.current) return
    const t = clock.elapsedTime
    ref.current.position.y = 2.9 + Math.sin(t * 2.1) * 0.15
    ref.current.rotation.z = Math.sin(t * 2.1 + 0.6) * 0.1
    const s = 1 + Math.sin(t * 2.1) * 0.06
    ref.current.scale.setScalar(s)
  })
  return (
    <group ref={ref} position={position}>
      {/* punta (apunta hacia la puerta, -z local) */}
      <mesh position={[0, 0, -0.28]} rotation={[-Math.PI / 2, 0, 0]}>
        <coneGeometry args={[0.26, 0.55, 12]} />
        <meshStandardMaterial color={GOLD} emissive={GOLD} emissiveIntensity={0.9} metalness={0.7} roughness={0.3} />
      </mesh>
      {/* asta */}
      <mesh position={[0, 0, 0.28]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.06, 0.06, 0.85, 8]} />
        <meshStandardMaterial color={GOLD} emissive={GOLD} emissiveIntensity={0.5} metalness={0.7} roughness={0.3} />
      </mesh>
    </group>
  )
}

function PortalGlow({ position, active }) {
  const ref = useRef()
  useFrame((state) => {
    if (ref.current) {
      const s = active ? 1.15 : 1
      ref.current.scale.setScalar(THREE.MathUtils.lerp(ref.current.scale.x, s, 0.15))
      ref.current.material.opacity = THREE.MathUtils.lerp(ref.current.material.opacity, active ? 0.35 : 0.15, 0.15)
    }
  })
  return (
    <mesh ref={ref} position={position}>
      <planeGeometry args={[2.3, 4.1]} />
      <meshBasicMaterial color="#ffdf9e" transparent opacity={0.15} side={THREE.DoubleSide} />
    </mesh>
  )
}

/* ---------------- Interactive hotspot ---------------- */
export function Hotspot({ position, data, y = 1.4 }) {
  const { setActiveInfo } = useMuseumStore()
  const mesh = useRef()
  const glow = useRef()
  const [hovered, setHovered] = useState(false)

  useFrame((state) => {
    if (!mesh.current) return
    const cam = state.camera.position
    const d = Math.hypot(cam.x - position[0], cam.z - position[2])
    const proximity = Math.max(0, 1 - d / 6)
    mesh.current.scale.setScalar(1 + proximity * 0.6 + (hovered ? 0.25 : 0))
    if (glow.current) {
      glow.current.material.opacity = 0.12 + proximity * 0.35 + (hovered ? 0.2 : 0)
    }
  })

  return (
    <group position={[position[0], y, position[2]]}>
      <mesh
        ref={mesh}
        onClick={(e) => {
          e.stopPropagation()
          setActiveInfo({ ...data, id: data.id })
        }}
        onPointerOver={(e) => {
          e.stopPropagation()
          setHovered(true)
          document.body.style.cursor = 'pointer'
        }}
        onPointerOut={() => {
          setHovered(false)
          document.body.style.cursor = 'default'
        }}
      >
        <sphereGeometry args={[0.16, 24, 24]} />
        <meshStandardMaterial color={GOLD} emissive={GOLD} emissiveIntensity={0.9} metalness={0.8} roughness={0.25} />
      </mesh>
      <mesh ref={glow}>
        <sphereGeometry args={[0.3, 24, 24]} />
        <meshBasicMaterial color={GOLD} transparent opacity={0.2} />
      </mesh>
      <Label3D position={[0, 0.6, 0]} lines={[data.title]} size={[2.6, 0.55]} opacity={hovered ? 1 : 0.85} />
    </group>
  )
}

/* ---------------- Framed artwork on wall ---------------- */
export function WallArt({ position, rotationY = 0, src, width = 2.4, height = 1.6 }) {
  const texture = useTexture(src)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 8
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <mesh position={[0, 0, -0.04]}>
        <boxGeometry args={[width + 0.24, height + 0.24, 0.08]} />
        <meshStandardMaterial color={GOLD} metalness={0.65} roughness={0.35} />
      </mesh>
      <mesh>
        <planeGeometry args={[width, height]} />
        <meshStandardMaterial map={texture} roughness={0.85} />
      </mesh>
    </group>
  )
}

/* ---------------- Artifact plinth ---------------- */
export function Plinth({ position, rotationY = 0, color = WOOD }) {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <mesh position={[0, 0.5, 0]} castShadow>
        <cylinderGeometry args={[0.55, 0.65, 1, 8]} />
        <meshStandardMaterial color={color} roughness={0.7} />
      </mesh>
      <mesh position={[0, 1.05, 0]}>
        <cylinderGeometry args={[0.62, 0.62, 0.08, 8]} />
        <meshStandardMaterial color={GOLD} metalness={0.7} roughness={0.3} />
      </mesh>
      {/* abstract artifact: urn / bust / book */}
      <mesh position={[0, 1.35, 0]} castShadow>
        <sphereGeometry args={[0.28, 16, 16]} />
        <meshStandardMaterial color="#c9b48a" roughness={0.5} metalness={0.2} />
      </mesh>
      <mesh position={[0, 1.05, 0.3]} rotation={[0.4, 0, 0]}>
        <boxGeometry args={[0.5, 0.06, 0.35]} />
        <meshStandardMaterial color="#7a2e2e" roughness={0.6} />
      </mesh>
    </group>
  )
}

/* ---------------- Sculptures (procedurales) ---------------- */
const STONE = '#b8a888'
const BRONZE = '#8a6f3c'

export function Sculpture({ position, variant = 'bust', scale = 1, rotationY = 0 }) {
  return (
    <group position={position} rotation={[0, rotationY, 0]} scale={scale}>
      {/* pedestal */}
      <mesh position={[0, 0.35, 0]} castShadow>
        <boxGeometry args={[0.9, 0.7, 0.9]} />
        <meshStandardMaterial color="#3a2f22" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.75, 0]}>
        <boxGeometry args={[1.05, 0.1, 1.05]} />
        <meshStandardMaterial color={GOLD} metalness={0.7} roughness={0.3} />
      </mesh>
      {variant === 'bust' && (
        <group position={[0, 0.8, 0]}>
          {/* torso */}
          <mesh position={[0, 0.55, 0]} castShadow>
            <cylinderGeometry args={[0.32, 0.48, 1.1, 12]} />
            <meshStandardMaterial color={STONE} roughness={0.55} />
          </mesh>
          {/* head */}
          <mesh position={[0, 1.35, 0]} castShadow>
            <sphereGeometry args={[0.3, 20, 20]} />
            <meshStandardMaterial color={STONE} roughness={0.5} />
          </mesh>
          {/* base neck */}
          <mesh position={[0, 1.05, 0]}>
            <cylinderGeometry args={[0.16, 0.2, 0.3, 10]} />
            <meshStandardMaterial color={STONE} roughness={0.55} />
          </mesh>
        </group>
      )}
      {variant === 'knot' && (
        <mesh position={[0, 1.5, 0]} rotation={[Math.PI / 2.4, 0.4, 0]} castShadow>
          <torusKnotGeometry args={[0.42, 0.13, 160, 24]} />
          <meshStandardMaterial color={BRONZE} metalness={0.85} roughness={0.3} />
        </mesh>
      )}
      {variant === 'obelisk' && (
        <group position={[0, 0.8, 0]}>
          <mesh position={[0, 1.1, 0]} castShadow>
            <cylinderGeometry args={[0.05, 0.32, 2.2, 4]} />
            <meshStandardMaterial color={STONE} roughness={0.45} metalness={0.15} />
          </mesh>
          <mesh position={[0, 2.35, 0]}>
            <sphereGeometry args={[0.14, 12, 12]} />
            <meshStandardMaterial color={GOLD} metalness={0.8} roughness={0.25} emissive={GOLD} emissiveIntensity={0.2} />
          </mesh>
        </group>
      )}
      {variant === 'figure' && (
        <group position={[0, 0.8, 0]}>
          {/* abstract standing figure */}
          <mesh position={[0, 0.9, 0]} castShadow>
            <capsuleGeometry args={[0.22, 1.1, 6, 12]} />
            <meshStandardMaterial color={STONE} roughness={0.55} />
          </mesh>
          <mesh position={[0, 1.75, 0]} castShadow>
            <sphereGeometry args={[0.24, 16, 16]} />
            <meshStandardMaterial color={STONE} roughness={0.5} />
          </mesh>
          <mesh position={[0.35, 1.15, 0.1]} rotation={[0.3, 0, -0.5]}>
            <capsuleGeometry args={[0.07, 0.7, 4, 8]} />
            <meshStandardMaterial color={BRONZE} metalness={0.7} roughness={0.4} />
          </mesh>
        </group>
      )}
    </group>
  )
}

/* ---------------- Wall sconce (lámpara de pared) ---------------- */
export function Sconce({ position, rotationY = 0, lit = true }) {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* brazo */}
      <mesh position={[0, 0, 0.12]} rotation={[Math.PI / 2.6, 0, 0]}>
        <cylinderGeometry args={[0.025, 0.025, 0.4, 8]} />
        <meshStandardMaterial color={BRASS} metalness={0.8} roughness={0.3} />
      </mesh>
      {/* base */}
      <mesh>
        <cylinderGeometry args={[0.09, 0.11, 0.06, 10]} />
        <meshStandardMaterial color={BRASS} metalness={0.8} roughness={0.3} />
      </mesh>
      {/* pantalla / tulipa */}
      <mesh position={[0, 0.16, 0.3]}>
        <coneGeometry args={[0.16, 0.24, 12, 1, true]} />
        <meshStandardMaterial
          color={lit ? '#f5e6c0' : '#6b5b3e'}
          emissive={lit ? '#ffca7a' : '#000000'}
          emissiveIntensity={lit ? 1.6 : 0}
          side={THREE.DoubleSide}
          roughness={0.9}
        />
      </mesh>
      {/* foco de luz cálida */}
      {lit && (
        <pointLight position={[0, 0.1, 0.45]} intensity={6} distance={7} color="#ffbf70" />
      )}
    </group>
  )
}

/* ---------------- Candelabro con llama parpadeante ---------------- */
function Flame({ position, scale = 1 }) {
  const ref = useRef()
  useFrame(({ clock }) => {
    if (!ref.current) return
    const t = clock.elapsedTime
    const f = 1 + Math.sin(t * 11 + position[0] * 7) * 0.12 + Math.sin(t * 23 + position[2] * 5) * 0.08
    ref.current.scale.set(scale * f, scale * (2 - f) * 1.05, scale * f)
    ref.current.material.emissiveIntensity = 1.8 + Math.sin(t * 17) * 0.5
  })
  return (
    <mesh ref={ref} position={position}>
      <sphereGeometry args={[0.05, 10, 10]} />
      <meshBasicMaterial color="#ffd98a" />
    </mesh>
  )
}

export function Candelabra({ position, scale = 1, candles = 3 }) {
  const offsets = candles === 1 ? [0] : candles === 2 ? [-0.14, 0.14] : [-0.22, 0, 0.22]
  return (
    <group position={position} scale={scale}>
      {/* base */}
      <mesh position={[0, 0.05, 0]} castShadow>
        <cylinderGeometry args={[0.22, 0.28, 0.1, 12]} />
        <meshStandardMaterial color={BRASS} metalness={0.85} roughness={0.25} />
      </mesh>
      {/* fuste */}
      <mesh position={[0, 0.55, 0]} castShadow>
        <cylinderGeometry args={[0.035, 0.05, 0.95, 10]} />
        <meshStandardMaterial color={BRASS} metalness={0.85} roughness={0.25} />
      </mesh>
      {/* brazos */}
      {offsets.map((x, i) => (
        <group key={i} position={[x, 0, 0]}>
          <mesh position={[0, 1.02, 0]} rotation={[0, 0, x === 0 ? 0 : x > 0 ? -0.5 : 0.5]}>
            <cylinderGeometry args={[0.02, 0.02, 0.4, 8]} />
            <meshStandardMaterial color={BRASS} metalness={0.85} roughness={0.25} />
          </mesh>
          {/* vela */}
          <mesh position={[x * 1.9, 1.16, 0]}>
            <cylinderGeometry args={[0.035, 0.04, 0.28, 10]} />
            <meshStandardMaterial color="#e9e0cd" roughness={0.6} />
          </mesh>
          <Flame position={[x * 1.9, 1.36, 0]} />
        </group>
      ))}
      {/* charol central si hay 3 */}
      {candles === 3 && (
        <mesh position={[0, 1.06, 0]}>
          <cylinderGeometry args={[0.05, 0.07, 0.1, 10]} />
          <meshStandardMaterial color={BRASS} metalness={0.85} roughness={0.25} />
        </mesh>
      )}
      <pointLight position={[0, 1.4, 0]} intensity={4} distance={6} color="#ffbf70" />
    </group>
  )
}

const BRASS = '#a8843c'
