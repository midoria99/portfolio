import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { useLang } from '../context/LangContext'
import { SKILLS } from '../data/portfolio'

export default function Skills() {
  const { t } = useLang()
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="container">
        <Reveal><SectionHeading id="skills-title" title={t.skills.title} sub={t.skills.sub} /></Reveal>
        <div className="skills">
          {SKILLS.map((group, gi) => (
            <Reveal key={group.cat} className="skills__group glass" delay={gi * 70}>
              <h3>{t.skills.categories[group.cat]}</h3>
              <ul>
                {group.items.map(([name, inUse]) => (
                  <li key={name} className="skill">
                    <div>
                      <strong>{name}</strong>
                      <span className="muted small">{t.skills.desc[name]}</span>
                    </div>
                    <span className={`status ${inUse ? '' : 'status--plan'}`}>{inUse ? t.skills.use : t.skills.learn}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
