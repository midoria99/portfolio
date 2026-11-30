import { ArrowUpRight } from 'lucide-react'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { useLang } from '../context/LangContext'

export default function Services() {
  const { t } = useLang()
  return (
    <section id="services" className="section" aria-labelledby="services-title">
      <div className="container">
        <Reveal><SectionHeading id="services-title" title={t.services.title} /></Reveal>
        <ul className="services">
          {t.services.items.map(([title, desc], i) => (
            <Reveal as="li" key={title} className="service" delay={i * 60}>
              <div>
                <h3>{title}</h3>
                <p className="muted">{desc}</p>
              </div>
              <a className="service__cta" href="#contact">{t.services.cta} <ArrowUpRight size={16} aria-hidden="true" /></a>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
