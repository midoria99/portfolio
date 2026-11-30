import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { GitHubIcon } from '../components/BrandIcons'
import { useLang } from '../context/LangContext'
import { LINKS } from '../data/links'
import { PROJECTS, SKILLS } from '../data/portfolio'

export default function Dashboard() {
  const { t } = useLang()
  const d = t.dashboard
  const all = SKILLS.flatMap((g) => g.items)

  return (
    <section id="dashboard" className="section" aria-labelledby="dash-title">
      <div className="container">
        <Reveal><SectionHeading id="dash-title" title={d.title} note={d.note} /></Reveal>
        <div className="dash">
          <Reveal className="dash__card glass">
            <h3>{d.use}</h3>
            <ul className="chips">{all.filter(([, u]) => u).map(([n]) => <li key={n} className="chip">{n}</li>)}</ul>
          </Reveal>
          <Reveal className="dash__card glass" delay={60}>
            <h3>{d.learn}</h3>
            <ul className="chips">{all.filter(([, u]) => !u).map(([n]) => <li key={n} className="chip chip--plan">{n}</li>)}</ul>
          </Reveal>
          <Reveal className="dash__card glass" delay={120}>
            <h3>{d.interests}</h3>
            <ul className="chips">{d.interestList.map((n) => <li key={n} className="chip">{n}</li>)}</ul>
          </Reveal>
          <Reveal className="dash__card glass dash__card--wide" delay={60}>
            <h3>{d.projects}</h3>
            <ul className="dash__projects">
              {PROJECTS.map((p) => (
                <li key={p.id}>
                  <span>{t.projects.items[p.id].name}</span>
                  <span className={`status ${p.done ? '' : 'status--plan'}`}>{p.done ? d.done : d.planned}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="dash__card glass" delay={120}>
            <h3>{d.github}</h3>
            <a className="btn" href={LINKS.github} target="_blank" rel="noopener noreferrer">
              <GitHubIcon size={18} /> github.com/midoria99
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
