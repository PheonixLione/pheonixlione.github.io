import { useEffect, useState } from 'react'
import {
  ArrowDown, ArrowUp, ArrowUpRight, Github, GraduationCap, Hand,
  Instagram, Linkedin, Mail, MapPin, Menu, Star, Trophy, X,
} from 'lucide-react'
import { profile, projects } from './data/projects'
import { HeroArt, HeroPaint, PaintLayer, Splat, TornEdge } from './Paint'
import { ProjectCard } from './ProjectCard'
import { LiveStatus, Note, PopTitle, ScrollStar, useChaos } from './Motion'

const { contact, education } = profile
const socials = [
  { name: 'GitHub', href: contact.github, Icon: Github, color: 'bg-paper' },
  { name: 'LinkedIn', href: contact.linkedin, Icon: Linkedin, color: 'bg-cyan' },
  { name: 'Instagram', href: contact.instagram, Icon: Instagram, color: 'bg-hot-pink' },
]

function Socials() {
  return socials.map(({ name, href, Icon, color }) => (
    <a className={`ink action square ${color}`} key={name} href={href} aria-label={name} target="_blank" rel="noreferrer">
      <Icon size={23} strokeWidth={2.5} />
    </a>
  ))
}

function Header() {
  const [open, setOpen] = useState(false)
  const [current, setCurrent] = useState('home')
  useEffect(() => {
    const sections = [...document.querySelectorAll('section[id], footer[id]')]
    let offsets, bottom
    function updateCurrent() {
      const y = window.scrollY
      const visible = offsets.findLast(section => section.start <= y)
      setCurrent(y >= bottom ? 'contact' : visible?.id ?? 'home')
    }
    function measure() {
      offsets = sections.map(section => ({
        id: section.id,
        start: section.getBoundingClientRect().top + window.scrollY - innerHeight * .4,
      }))
      bottom = document.documentElement.scrollHeight - innerHeight - 2
      updateCurrent()
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(document.body)
    window.addEventListener('resize', measure)
    window.addEventListener('scroll', updateCurrent, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
      window.removeEventListener('scroll', updateCurrent)
    }
  }, [])
  return (
    <header className="bg-paper fixed inset-x-0 top-0 z-20" onKeyDown={e => { if (e.key === 'Escape') setOpen(false) }}>
      <div className="wrap flex items-center justify-between">
        <div className="brand flex items-center">
          <a className="logo" href="#home" aria-label="Supreme Khatiwada home" onClick={() => setOpen(false)}>SK.</a>
          <ScrollStar />
        </div>
        <nav aria-label="Main" id="navigation" className={open ? 'expanded' : ''}>
          {['Home', 'Projects', 'About', 'Contact'].map(item => (
            <a key={item} href={`#${item.toLowerCase()}`} aria-current={current === item.toLowerCase() ? 'location' : undefined}
              onClick={() => setOpen(false)}>{item}</a>
          ))}
        </nav>
        <div className="header-tools flex items-center">
          <LiveStatus />
          <div className="header-socials flex gap-4"><Socials /></div>
          <button aria-label={open ? 'Close menu' : 'Open menu'} aria-controls="navigation" aria-expanded={open}
            className="action ink square bg-sun menu" onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero relative" aria-label="Introduction">
      <HeroPaint />
      <div className="wrap relative flex items-center">
        <div className="intro">
          <div className="hello ink bg-hot-pink">
            <Hand size={23} strokeWidth={2.3} className="-rotate-25" /> Hey, I'm
            <svg className="decor greeting-rays" aria-hidden="true" viewBox="0 0 43 43" stroke="#111" strokeWidth="5" strokeLinecap="round">
              <path d="M31 17L26 4M20 24L6 12M15 34L3 32" />
            </svg>
          </div>
          <h1 className="headline">
            {profile.name.split(' ').map(part => <span key={part}>{part} </span>)}
          </h1>
          <div className="bio">
            <p className="role">Data Science Student</p>
            <p className="location flex items-center gap-2"><MapPin size={21} strokeWidth={2.6} />{education.institution} · {education.campus}, Nepal</p>
          </div>
          <div className="hero-actions flex flex-wrap gap-5">
            <a className="action ink bg-cyan" href="#projects">View Projects <ArrowDown /></a>
            <a className="action ink bg-paper" href="#contact"><Mail /> Get in Touch</a>
          </div>
        </div>
        <HeroArt />
      </div>
    </section>
  )
}

const toolkit = [...new Set(projects.flatMap(project => project.technologies))]

function SkillStrip({ tools = false }) {
  return (
    <div className={`strip relative z-10 ${tools ? 'tools' : 'skills'}`} aria-hidden="true">
      <div className="track flex w-max">
        {[0, 1].map(copy => (
          <ul className="flex" key={copy} aria-hidden={copy === 1}>
            {(tools ? toolkit : profile.competencies).map(skill => (
              <li key={skill} className="flex items-center">
                <svg aria-hidden="true" viewBox="0 0 40 40" stroke="var(--color-ink)" strokeWidth="2.4" strokeLinejoin="round">
                  <path d="M20 2L23 14L33 7L26 17L38 20L26 23L33 33L23 26L20 38L17 26L7 33L14 23L2 20L14 17L7 7L17 14Z"/>
                </svg>{skill}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}

function Projects() {
  return (
    <section className="projects panel" id="projects">
      <PaintLayer />
      <div className="wrap relative">
        <PopTitle letters>Projects</PopTitle>
        <div className="grid md:grid-cols-2 gap-8 lg:gap-11">
          {projects.map((project, i) => <ProjectCard key={project.id} project={project} number={i + 1} />)}
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section className="about panel" id="about">
      <PaintLayer />
      <div className="wrap relative">
        <div className="about-title">
          <PopTitle>About me</PopTitle>
          <Note className="grade-note">{education.cgpa} CGPA</Note>
          <Note className="award-note"><Trophy size={18} /> KU DATA VIZ WINNER</Note>
        </div>
        <div className="about-grid grid md:grid-cols-2 gap-8 lg:gap-11">
          <figure className="portrait ink bg-paper">
            <img src="/supreme-khatiwada.jpg" width="1268" height="724" loading="lazy"
              alt={`${profile.name} wearing sunglasses in front of snow-covered mountains`} />
            <figcaption>
              <Star aria-hidden="true" fill="var(--color-sun)" />
              {profile.name}
              <Star aria-hidden="true" fill="var(--color-hot-pink)" />
            </figcaption>
          </figure>
          <article className="ink bg-paper card-body">
            <GraduationCap size={42} className="mb-4"/>
            <h3>{education.degree}</h3>
            <p className="mt-4">{education.institution}, {education.campus}</p>
            <p className="font-mono mt-1">{education.period}</p>
            <div className="flex flex-wrap gap-4 mt-6">
              <span className="metric ink bg-lime">CGPA {education.cgpa}</span>
              <span className="metric ink bg-blush">Class of {education.classOf}</span>
            </div>
            {profile.awards.map(award => (
              <div key={award.title} className="flex gap-4 items-center mt-9 pt-6 border-t-2">
                <Trophy size={36} className="shrink-0" fill="#FFD600" />
                <div><strong>{award.title}</strong><p>{award.institution} · {award.year}</p></div>
              </div>
            ))}
          </article>
          <article className="ink bg-paper card-body">
            <h3>Skills & languages</h3>
            <p className="mt-4">{profile.competencies.join(' · ')}</p>
            <div className="mt-5">
              {profile.languages.map(lang => <p key={lang.name}><strong>{lang.name}</strong> — {lang.proficiency}</p>)}
            </div>
            <h4>Availability</h4>
            <p>{profile.availability}</p>
            <p>Mode — {profile.mode}</p>
            <p>{profile.mobility}</p>
          </article>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <footer className="contact panel" id="contact">
      <TornEdge />
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <Splat className="contact-splash" />
      </div>
      <div className="wrap relative flex flex-col items-center text-center">
        <PopTitle>Get in touch</PopTitle>
        <Note className="open-note" cursor={false}><LiveStatus /></Note>
        <div className="flex flex-wrap justify-center gap-5">
          {[contact.personalEmail, contact.universityEmail].map(email => (
            <a className="ink action bg-paper" href={`mailto:${email}`} key={email}>{email}<ArrowUpRight /></a>
          ))}
        </div>
        <div className="flex items-center gap-4 mt-9">
          <Socials />
          <a className="ink action square bg-sun" href="#home" aria-label="Back to top"><ArrowUp size={22} /></a>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  const root = useChaos()
  return (
    <div id="home" ref={root}>
      <Header />
      <main>
        <Hero />
        <SkillStrip />
        <Projects />
        <SkillStrip tools />
        <About />
      </main>
      <Contact />
    </div>
  )
}
