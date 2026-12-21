import { useId } from 'react'
import { Play } from 'lucide-react'
import { Note } from './Motion'

// Stable droplet positions keep splatters identical across renders.
const droplets = Array.from({ length: 61 }, (_, i) => {
  const angle = i * 2.4
  const distance = 30 + ((i * 17) % 63)
  return {
    cx: 100 + Math.sin(angle) * distance,
    cy: 100 + Math.cos(angle) * distance,
    r: i % 9 === 0 ? 4 : 0.6 + (i % 5) * 0.45,
  }
})

export function Splat({ className = '', from = 'currentColor', to = from }) {
  const id = useId()
  return (
    <svg aria-hidden="true" viewBox="0 0 200 200" className={`decor splat ${className}`}>
      <defs>
        <linearGradient id={id} x2="1" y2="1">
          <stop stopColor={from} /><stop offset="1" stopColor={to} />
        </linearGradient>
      </defs>
      <g fill={`url(#${id})`}>
        <path d="M78 82Q81 75 35 15Q83 70 87 65C92 59 85 54 90 53S95 76 104 64Q110 55 117 23Q112 69 119 72T168 45Q128 84 136 88T190 88Q125 100 134 106T165 128Q133 113 128 123T147 187Q116 127 109 135T98 177Q97 130 87 135T50 179Q80 129 68 127T7 154Q70 114 66 106T24 94Q75 97 70 90T29 60Q76 86 78 82"/>
        <ellipse cx="99" cy="99" rx="36" ry="34"/>
        {droplets.map((drop, i) => <circle key={i} {...drop} />)}
      </g>
    </svg>
  )
}

export function PaintLayer({ className = '' }) {
  const id = useId()
  return (
    <div className={`paint-layer ${className}`} aria-hidden="true">
      <svg className="pools" viewBox="0 0 1440 900" preserveAspectRatio="none">
        <defs>
          <linearGradient id={id} x2=".8" y2="1">
            <stop stopColor="var(--pool-a)" />
            <stop offset="1" stopColor="var(--pool-b)" />
          </linearGradient>
        </defs>
        <path fill={`url(#${id})`} d="M-20 30C168 7 32 256 344 197S631 401 520 462S95 391 154 568S-28 750-20 760Z M1490 78C1333 232 1403 291 1138 354S850 685 1200 692S1284 858 1520 963Z" />
        <path fill="var(--pool-c)" d="M-10 618Q222 420 242 652T742 740T879 920H-10Z M1510 360C1324 409 1071 213 1143 103T912 -50H1510Z" />
      </svg>
      <Splat className="left-splash" from="var(--pool-d)" to="var(--pool-e)" />
      <Splat className="right-splash" />
      <span className="dots" /><span className="stripes" />
    </div>
  )
}

function Spark({ className, fill = '#fffdf3' }) {
  return (
    <svg viewBox="0 0 60 72" className={`decor spark ${className}`} fill={fill} stroke="#111" strokeLinejoin="round" strokeWidth="4">
      <path d="M30 3Q33 33 57 36Q34 39 30 69Q26 39 3 36Q26 33 30 3Z" />
    </svg>
  )
}

export function HeroPaint() {
  return (
    <div aria-hidden="true" className="hero-paint absolute inset-0 overflow-hidden pointer-events-none">
      <div className="brush-field" />
      <div className="corner-paint" />
      <div className="dots" />
      <Splat className="edge-ink" />
      <Splat className="green-splash" from="var(--color-emerald)" to="var(--color-teal)" />
      <svg className="decor sticker smile" viewBox="0 0 100 100">
        <circle className="cutout" cx="50" cy="50" r="43" fill="var(--color-tangerine)" />
        <ellipse cx="36" cy="39" rx="5" ry="11" />
        <path className="feature" d="M57 40Q64 29 72 39M26 56Q48 91 75 56M23 59L29 53M71 53L78 59" />
        <path d="M18 44Q22 19 47 17Q24 24 18 44" fill="var(--color-lemon)" />
      </svg>
      <svg className="decor sticker star" viewBox="0 0 100 100">
        <path className="cutout" fill="var(--color-hot-pink)" d="M50 5 62 34 95 38 70 60 78 93 50 75 20 92 29 60 5 36 38 34Z" />
        <path d="M14 40 42 38 44 31 46 44 22 45Z" fill="white" />
      </svg>
    </div>
  )
}

export function HeroArt({ playMotion }) {
  return (
    <div className="hero-art">
      <Splat className="computer-splat" from="var(--color-cherry)" to="var(--color-magenta)" />
      <img src="/computer.webp" alt="" fetchPriority="high" width="1254" height="1254" />
      {playMotion ? (
        <button className="play-motion action ink bg-sun" onClick={playMotion}>
          <Play size={15} fill="currentColor" /> Play animations
        </button>
      ) : <Note className="tabs-note">47 TABS OPEN</Note>}
      <svg className="decor lightning" viewBox="0 0 94 124" stroke="#111" strokeWidth="5" strokeLinejoin="round">
        <path fill="#FFD600" d="M51 4L6 69L38 63L17 119L88 43L53 48L82 5Z" />
        <path fill="#fff59d" stroke="none" d="M53 9L17 59L57 18L70 10Z"/>
      </svg>
      <Spark className="spark-one" />
      <Spark className="spark-two" fill="#FFD600" />
      <Spark className="spark-three" />
      <svg className="decor sticker flower" viewBox="0 0 104 104">
        <path className="cutout" fill="var(--color-pop-purple)" d="M36 23C34-2 70-2 68 23C86 4 108 36 82 44C110 46 98 83 76 69C92 95 54 109 52 81C50 109 12 95 28 69C6 83-6 46 22 44C-4 36 18 4 36 23Z"/>
        <path d="M22 52Q52 16 82 52Q52 88 22 52Z" fill="white" stroke="#111" strokeWidth="3.5"/>
        <circle cx="52" cy="52" r="15" fill="var(--color-cyan)" stroke="#111" strokeWidth="3"/>
        <circle cx="52" cy="52" r="9"/>
        <circle cx="56" cy="48" r="3.5" fill="white"/>
      </svg>
      <svg className="decor sticker code" viewBox="0 0 128 80">
        <rect className="cutout" x="6" y="6" width="116" height="68" rx="12" fill="var(--color-hot-pink)" />
        <path className="feature" d="M43 24 24 40 43 56M85 24 104 40 85 56M71 19 57 61" />
      </svg>
      <svg className="decor curve" viewBox="0 0 175 105" fill="none" stroke="#111" strokeLinecap="round" strokeLinejoin="round" strokeWidth="5">
        <path d="M6 47C68 107 119 53 88 39C59 25 74 126 164 12M132 22L166 9L165 44"/>
      </svg>
    </div>
  )
}

export function TornEdge() {
  return (
    <svg className="torn" aria-hidden="true" preserveAspectRatio="none" viewBox="0 0 600 32">
      <path fill="currentColor" d="M0 0L12 7L18 3L39 15L64 8L70 13L73 10L102 23L125 17L129 20L143 8L161 14L191 3L198 8L202 6L224 18L240 5L259 10L265 8L274 19L281 17L298 25L324 13L340 19L354 10L369 15L380 5L402 13L405 9L432 23L442 16L455 21L469 7L477 10L488 4L508 17L521 13L526 15L545 8L563 19L582 14L587 17L600 7V32H0Z"/>
    </svg>
  )
}
