import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import ProjectModal from '../components/ProjectModal'
import { useLang } from '../context/LangContext'
import { PROJECTS } from '../data/portfolio'

export default function Projects() {
  const { t } = useLang()
  const [filter, setFilter] = useState('All')
  const [openId, setOpenId] = useState(null)

  const techs = [...new Set(PROJECTS.flatMap((p) => p.tech))]
  const visible = PROJECTS.filter((p) => filter === 'All' || p.tech.includes(filter))
  const current = PROJECTS.find((p) => p.id === openId) || null

  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="container">
        <Reveal><SectionHeading id="projects-title" title={t.projects.title} /></Reveal>

        <div className="filters" role="group" aria-label={t.projects.filterLabel}>
          {['All', ...techs].map((x) => (
            <button key={x} type="button" className="filter" aria-pressed={filter === x} onClick={() => setFilter(x)}>
              {x === 'All' ? t.projects.all : x}
            </button>
          ))}
        </div>

        <div className="projects">
          {visible.map((p, i) => {
            const copy = t.projects.items[p.id]
            const featured = filter === 'All' && i === 0
            return (
              <article key={p.id} className={`project glass ${featured ? 'project--featured' : ''}`}>
                <div className="project__thumb" style={{ '--from': p.from, '--to': p.to }} role="img" aria-label={`${t.projects.placeholder}: ${copy.name}`}>
                  <span>{p.initials}</span>
                  <i /><i /><i />
                </div>
                <div className="project__body">
                  <span className={`status ${p.done ? '' : 'status--plan'}`}>{p.done ? t.projects.done : t.projects.planned}</span>
                  <h3>{copy.name}</h3>
                  <p className="muted">{copy.desc}</p>
                  <ul className="chips">{p.tech.map((x) => <li key={x} className="chip">{x}</li>)}</ul>
                  <button type="button" className="link-btn" onClick={() => setOpenId(p.id)}>
                    {t.projects.details} <ArrowRight size={16} aria-hidden="true" />
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      </div>
      <ProjectModal project={current} onClose={() => setOpenId(null)} />
    </section>
  )
}
