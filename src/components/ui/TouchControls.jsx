import { useRef, useState, useEffect } from 'react'
import { Move } from 'lucide-react'
import { moveInput } from '../../scenes/MuseumKit'

// Joystick virtual para dispositivos táctiles
export default function TouchControls() {
  const [visible, setVisible] = useState(false)
  const baseRef = useRef(null)
  const knobRef = useRef(null)
  const activeId = useRef(null)
  const center = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const coarse = window.matchMedia('(pointer: coarse)').matches
    setVisible(coarse)
    return () => {
      moveInput.x = 0
      moveInput.y = 0
    }
  }, [])

  if (!visible) return null

  const R = 52

  const onDown = (e) => {
    activeId.current = e.pointerId
    const rect = baseRef.current.getBoundingClientRect()
    center.current = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }
    update(e)
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const update = (e) => {
    let dx = e.clientX - center.current.x
    let dy = e.clientY - center.current.y
    const len = Math.hypot(dx, dy)
    if (len > R) {
      dx = (dx / len) * R
      dy = (dy / len) * R
    }
    if (knobRef.current) knobRef.current.style.transform = `translate(${dx}px, ${dy}px)`
    moveInput.x = dx / R
    moveInput.y = -dy / R
  }

  const onMove = (e) => {
    if (e.pointerId === activeId.current) update(e)
  }

  const onUp = (e) => {
    if (e.pointerId !== activeId.current) return
    activeId.current = null
    moveInput.x = 0
    moveInput.y = 0
    if (knobRef.current) knobRef.current.style.transform = 'translate(0px, 0px)'
  }

  return (
    <div data-ui className="pointer-events-none absolute bottom-6 left-6 z-30">
      <div
        ref={baseRef}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        className="pointer-events-auto relative flex h-32 w-32 touch-none items-center justify-center rounded-full border border-gold/40 bg-coal/50 backdrop-blur-sm"
        aria-label="Joystick de movimiento"
      >
        <Move size={18} className="absolute -top-1 text-gold/60" />
        <div
          ref={knobRef}
          className="h-12 w-12 rounded-full border border-gold/60 bg-gold/20 backdrop-blur-sm"
        />
      </div>
      <p className="mt-2 text-center text-[9px] uppercase tracking-[0.25em] text-beige/50">
        Desliza para caminar · Arrastra la pantalla para mirar
      </p>
    </div>
  )
}
