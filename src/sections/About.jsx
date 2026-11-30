import { useRef } from 'react'
import portrait from '../assets/portrait.jpg'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { useLang } from '../context/LangContext'

const SIGNATURE =
  'M126.4 164.1 C166.4 156.1 259 148.8 283 148.8 C324.3 150 299 276.7 295.5 324.1 C289.2 368.9 262.9 382.1 233.3 337.2 C213.9 310 221.2 240 360.2 244.9 C362 288.1 349.3 387.5 344.7 458.2 C344.7 458.2 348.9 289.8 382.8 245.7 C404.5 222.9 450.3 223.3 442.3 269.4 C414.9 328.6 344.9 333.4 316.2 334.3 C340.2 334.3 547.2 320.3 571.2 320.3'

export default function About() {
  const { t } = useLang()
  const tiltRef = useRef(null)

  // Gentle pointer tilt on fine pointers only; skipped for reduced motion.
  const onMove = (e) => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || e.pointerType !== 'mouse') return
    const el = tiltRef.current
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width
    const y = (e.clientY - r.top) / r.height
    el.style.transform = `perspective(800px) rotateY(${(x - 0.5) * 10}deg) rotateX(${(0.5 - y) * 10}deg)`
    el.style.setProperty('--mx', `${x * 100}%`)
    el.style.setProperty('--my', `${y * 100}%`)
  }
  const onLeave = () => { if (tiltRef.current) tiltRef.current.style.transform = '' }

  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <Reveal className="container about">
        <div className="about__photo">
          <div className="tilt" ref={tiltRef} onPointerMove={onMove} onPointerLeave={onLeave}>
            <img src={portrait} alt={t.about.portrait} width="420" height="420" loading="lazy" decoding="async" />
          </div>
        </div>
        <div className="about__text">
          <SectionHeading id="about-title" title={t.about.title} />
          <p className="lead">{t.about.p1}</p>
          <p className="lead">{t.about.p2}</p>
          <p className="lead">{t.about.p3}</p>
          <svg className="signature" viewBox="0 0 900 460" role="img" aria-label={t.about.signature}>
            <path pathLength="1" d={SIGNATURE} />
          </svg>
        </div>
      </Reveal>
    </section>
  )
}
