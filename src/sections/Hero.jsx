import { Fragment } from 'react'
import { ArrowDown } from 'lucide-react'
import { useLang } from '../context/LangContext'
import { SKILLS } from '../data/portfolio'
import { GitHubIcon } from '../components/BrandIcons'
import { LINKS } from '../data/links'

export default function Hero() {
  const { t } = useLang()
  const names = SKILLS.flatMap((g) => g.items)
  const using = names.filter(([, u]) => u).map(([n]) => n)
  const learning = names.filter(([, u]) => !u).map(([n]) => n)
  const words = t.hero.headline.split(' ')

  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__copy">
          <span className="badge hero__rise" style={{ '--i': 0 }}>{t.hero.badge}</span>
          <h1 id="hero-title" className="hero__title" aria-label={t.hero.headline}>
            {words.map((w, i) => (
              <Fragment key={`${w}-${i}`}>
                {i > 0 && ' '}
                <span className="hero__word" style={{ '--i': i + 1 }} aria-hidden="true">{w}</span>
              </Fragment>
            ))}
          </h1>
          <p className="hero__role hero__rise" style={{ '--i': words.length + 1 }}>{t.hero.role}</p>
          <p className="lead hero__rise" style={{ '--i': words.length + 2 }}>{t.hero.desc}</p>
          <div className="hero__cta hero__rise" style={{ '--i': words.length + 3 }}>
            <a className="btn btn--primary" href="#projects">{t.hero.ctaProjects}</a>
            <a className="btn" href="#contact">{t.hero.ctaContact}</a>
            <a className="btn btn--ghost" href={LINKS.github} target="_blank" rel="noopener noreferrer">
              <GitHubIcon size={18} /> GitHub
            </a>
          </div>
        </div>

        <aside className="hero__card glass hero__rise" style={{ '--i': words.length + 4 }} aria-label={t.hero.nowTitle}>
          <h2 className="hero__card-title">{t.hero.nowTitle}</h2>
          <p className="muted">{t.hero.student}</p>
          <div className="hero__group">
            <h3>{t.hero.using}</h3>
            <ul className="chips">{using.map((n) => <li key={n} className="chip">{n}</li>)}</ul>
          </div>
          <div className="hero__group">
            <h3>{t.hero.learning}</h3>
            <ul className="chips">{learning.map((n) => <li key={n} className="chip chip--plan">{n}</li>)}</ul>
          </div>
        </aside>
      </div>

      <a className="hero__scroll" href="#about" aria-label={t.hero.scroll}>
        <ArrowDown size={18} aria-hidden="true" />
      </a>
    </section>
  )
}
