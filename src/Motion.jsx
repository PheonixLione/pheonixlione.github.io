import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
const motionKey = 'portfolio.motion'

function initialOptIn() {
  if (!reducedMotion.matches) return false
  const choice = new URLSearchParams(location.search).get('motion')
  if (choice === 'play') return true
  if (choice === 'system') return false
  try {
    return localStorage.getItem(motionKey) === 'play'
  } catch {
    return false
  }
}

const subscribe = notify => {
  reducedMotion.addEventListener('change', notify)
  return () => reducedMotion.removeEventListener('change', notify)
}

export function useChaos() {
  const reduced = useSyncExternalStore(subscribe, () => reducedMotion.matches)
  const [optedIn, setOptedIn] = useState(initialOptIn)
  const active = !reduced || optedIn
  useEffect(() => {
    if (!reduced) setOptedIn(false)
    try {
      if (reduced && optedIn) localStorage.setItem(motionKey, 'play')
      else localStorage.removeItem(motionKey)
    } catch {
      // Private browsing may allow only an in-memory choice.
    }
    // Don't pass a personal motion override along when sharing the page.
    const url = new URL(location.href)
    if (['play', 'system'].includes(url.searchParams.get('motion'))) {
      url.searchParams.delete('motion')
      history.replaceState(history.state, '', url)
    }
  }, [reduced, optedIn])
  const root = useRef(null)

  useEffect(() => {
    if (!active) return
    const desktop = window.matchMedia('(any-hover: hover) and (any-pointer: fine)')
    const nodes = root.current.querySelectorAll('.sticker, .splat, .spark, .curve, .lightning, .note-paper, .track, .pools, .hero-art img, .greeting-rays, .live-dot, .cursor-mark')
    const visible = new Map()
    function setVisible(node, show) {
      // Mobile browsers may report stale intersections after restoring a tab.
      node.classList.toggle('offscreen', !show && desktop.matches)
      if (!show) visible.delete(node)
      else if (node.matches('.sticker, .splat, .spark, .curve, .lightning, .note-paper')) {
        visible.set(node, node.matches('.note-paper') ? 2 : node.matches('.spark, .flower') ? 9 : 6)
      }
    }
    const observer = typeof IntersectionObserver !== 'undefined' && new IntersectionObserver(entries => {
      for (const entry of entries) setVisible(entry.target, entry.isIntersecting)
    }, { rootMargin: '60px' })
    nodes.forEach(node => observer ? observer.observe(node) : setVisible(node, true))

    // Batch input and update only the painted elements, never the page root.
    let frame, x, y
    function draw() {
      frame = null
      for (const [node, depth] of visible) {
        node.style.translate = (x * depth).toFixed(1) + 'px ' + (y * depth).toFixed(1) + 'px'
      }
    }
    function move(event) {
      if (!desktop.matches || event.pointerType !== 'mouse') return
      x = 1 - 2 * event.clientX / innerWidth
      y = 1 - 2 * event.clientY / innerHeight
      if (frame == null) frame = requestAnimationFrame(draw)
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => {
      window.removeEventListener('pointermove', move)
      cancelAnimationFrame(frame)
      if (observer) observer.disconnect()
      nodes.forEach(node => {
        node.classList.remove('offscreen')
        node.style.removeProperty('translate')
      })
    }
  }, [active])

  return { active, root, playMotion: active ? null : () => setOptedIn(true) }
}

export function ScrollStar({ active }) {
  const { scrollYProgress } = useScroll()
  const angle = useTransform(scrollYProgress, progress => 360 * progress * (1 + 4 * progress))

  return (
    <motion.svg className="scroll-star" viewBox="0 0 60 60" aria-hidden="true" style={{ rotate: active ? angle : 0 }}>
      <path stroke="currentColor" strokeWidth="3" strokeLinejoin="round" fill="var(--color-hot-pink)"
        d="M30 2L35 13 44 6 43 18 55 16 48 26 58 30 48 35 54 45 42 43 44 55 34 48 30 58 25 47 16 54 17 42 5 44 12 34 2 30 12 25 6 15 18 17 16 5 26 12Z" />
      <circle cx="30" cy="30" r="8" stroke="currentColor" strokeWidth="3" fill="var(--color-sun)"/>
    </motion.svg>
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
