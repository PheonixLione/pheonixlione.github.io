import { useRef } from 'react'
import { motion } from 'framer-motion'
import { profile } from './data/projects'
import { Activity, ArrowUpRight, BellRing, ChartScatter, Plus, Wallet, X } from 'lucide-react'

const art = {
  seir: { Icon: Activity, color: 'bg-cyan' },
  wallet: { Icon: Wallet, color: 'bg-blush' },
  ipo: { Icon: BellRing, color: 'bg-sun' },
  hepatitis: { Icon: ChartScatter, color: 'bg-mint' },
}

const spring = { type: 'spring', stiffness: 400, damping: 20 }

export function ProjectCard({ project, number, active }) {
  const dialog = useRef(null)
  const { Icon, color } = art[project.id]
  const tilt = [1, 4].includes(number) ? -1.15 : 1.15
  const accent = number % 2 ? '#FF1744' : '#2962FF'
  const frames = {
    rest: { rotate: tilt, scale: 1, y: 0, boxShadow: `5px 5px 0 #111, 8px 8px 0 ${accent}` },
    raised: { rotate: 0, scale: 1.025, y: -4, boxShadow: `5px 5px 0 #111, 13px 13px 0 ${accent}` },
  }
  return (
    <motion.article className="project relative flex flex-col" initial={false} animate="rest"
      whileHover={active ? 'raised' : undefined}>
      <motion.div className="window-frame ink bg-paper" aria-hidden="true" variants={frames}
        transition={active ? spring : { duration: 0 }}>
        <div className={`window-title ${color}`} />
      </motion.div>
      <div className="project-bar flex items-center justify-between">
        <span className="window-dots" aria-hidden="true"><i /><i /><i /></span>
        <span className="font-mono font-bold">0{number} / {project.type}</span>
        <Icon size={34} strokeWidth={2.6} aria-hidden="true" />
      </div>
      <div className="card-body flex flex-col items-start grow">
        <h3>{project.title}</h3>
        <p className="mt-4 mb-7">{project.scope.split('. ')[0]}.</p>
        <div className="flex flex-wrap items-center justify-between gap-5 mt-auto w-full">
          <span className={`metric ink ${color}`}>{project.highlight}</span>
          <button className="ink action bg-paper" onClick={() => dialog.current.showModal()} aria-label={`Details for ${project.title}`}>
            Details <Plus size={19} strokeWidth={3} />
          </button>
        </div>
      </div>
      <dialog className="ink bg-paper" ref={dialog} aria-labelledby={project.id}
        onClick={event => { if (event.target === dialog.current) dialog.current.close() }}>
        <div className="relative">
          <div className={`project-bar ${color} sticky top-0 flex items-center justify-between gap-3`}>
            <span className="font-mono font-bold">{project.type}</span>
            <button className="ink action square bg-paper" aria-label="Close details" onClick={() => dialog.current.close()}><X /></button>
          </div>
          <div className="card-body">
            <h3 id={project.id}>{project.title}</h3>
            {project.supervisor && <p className="mt-3 font-semibold">Supervisor — {project.supervisor}</p>}
            <h4>Scope</h4><p>{project.scope}</p>
            <h4>Key outcomes & deliverables</h4><p>{project.outcomes}</p>
            <h4>Technologies</h4><p>{project.technologies.join(', ')}</p>
            <a className={`ink action mt-7 ${color}`}
              href={project.link.url || `mailto:${profile.contact.personalEmail}?subject=${encodeURIComponent('Report request — ' + project.title)}`}
              target={project.link.url ? '_blank' : undefined} rel="noreferrer">
              {!project.link.url ? 'Request report' : project.supervisor ? 'Defense report (PDF)' : 'View on GitHub'} <ArrowUpRight />
            </a>
          </div>
        </div>
      </dialog>
    </motion.article>
  )
}
