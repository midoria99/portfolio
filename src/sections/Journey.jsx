import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { useLang } from '../context/LangContext'

export default function Journey() {
  const { t } = useLang()
  return (
    <section id="journey" className="section" aria-labelledby="journey-title">
      <div className="container">
        <Reveal><SectionHeading id="journey-title" title={t.journey.title} /></Reveal>
        <ol className="timeline">
          {t.journey.items.map(([title, note], i) => (
            <Reveal as="li" key={title} delay={i * 60}>
              <h3>{title}</h3>
              <p className="muted">{note}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
