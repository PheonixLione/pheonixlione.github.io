import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { motion, useMotionValue, useMotionValueEvent, useScroll, useTransform } from 'framer-motion'

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
const subscribe = notify => {
  reducedMotion.addEventListener('change', notify)
  return () => reducedMotion.removeEventListener('change', notify)
}

export function useChaos() {
  const reduced = useSyncExternalStore(subscribe, () => reducedMotion.matches)
  const [requested, setRequested] = useState(() => {
    try { return localStorage.getItem('portfolio-motion') !== 'calm' }
    catch { return true }
  })
  const active = requested && !reduced
  const root = useRef(null)

  function toggle() {
    const next = !requested
    setRequested(next)
    try { localStorage.setItem('portfolio-motion', next ? 'on' : 'calm') }
    catch { /* This tab still works when storage is unavailable. */ }
  }

  useEffect(() => {
    if (!active) return
    const desktop = window.matchMedia('(hover: hover) and (pointer: fine)')
    let frame
    function move(event) {
      if (!desktop.matches || event.pointerType !== 'mouse') return
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const style = root.current.style
        style.setProperty('--mx', 1 - 2 * event.clientX / innerWidth)
        style.setProperty('--my', 1 - 2 * event.clientY / innerHeight)
      })
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => {
      window.removeEventListener('pointermove', move)
      cancelAnimationFrame(frame)
    }
  }, [active])

  return { active, reduced, toggle, root }
}

export function ScrollStar({ active }) {
  const { scrollYProgress } = useScroll()
  const angle = useTransform(scrollYProgress, progress => 360 * progress * (1 + 4 * progress))
  const rotation = useMotionValue(0)
  useMotionValueEvent(angle, 'change', value => {
    if (active) rotation.set(value)
  })

  return (
    <motion.svg className="scroll-star" viewBox="0 0 60 60" aria-hidden="true" style={{ rotate: rotation }}>
      <path stroke="currentColor" strokeWidth="3" strokeLinejoin="round" fill="var(--color-hot-pink)"
        d="M30 2L35 13 44 6 43 18 55 16 48 26 58 30 48 35 54 45 42 43 44 55 34 48 30 58 25 47 16 54 17 42 5 44 12 34 2 30 12 25 6 15 18 17 16 5 26 12Z" />
      <circle cx="30" cy="30" r="8" stroke="currentColor" strokeWidth="3" fill="var(--color-sun)"/>
    </motion.svg>
  )
}

export function MotionSwitch({ active, toggle, reduced }) {
  return (
    <button type="button" className="motion-switch ink" aria-pressed={active}
      aria-label="Chaos animations" disabled={reduced} onClick={toggle}
      title={reduced ? 'Calm mode follows your reduced motion setting' : active ? 'Switch to Calm' : 'Turn Chaos on'}>
      CHAOS: <span>ON</span> / <span>CALM</span>
    </button>
  )
}

export function Cursor() {
  return <span aria-hidden="true" className="cursor-mark">_</span>
}

export function LiveStatus() {
  return (
    <span className="live-status">
      <span aria-hidden="true" className="live-dot" />LIVE / OPEN TO WORK<Cursor />
    </span>
  )
}

// The paper moves independently so that even the sticker numbers stay readable.
export function Note({ className, children, cursor = true }) {
  return (
    <span className={`note ${className}`}>
      <span className="note-paper ink" />
      <span className="note-copy">{children}{cursor && <Cursor />}</span>
    </span>
  )
}
