import { useEffect, useRef, useState } from 'react'
import { Command, Languages, Menu, X } from 'lucide-react'
import { useLang } from '../context/LangContext'
import { useActiveSection } from '../hooks/useActiveSection'
import { SECTION_IDS } from '../data/links'

export default function Navbar({ onOpenPalette }) {
  const { t, lang, toggle } = useLang()
  const active = useActiveSection(SECTION_IDS)
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const barRef = useRef(null)
  const panelRef = useRef(null)

  // Scroll state + progress line (written straight to a CSS variable, no re-render).
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
      const max = document.documentElement.scrollHeight - window.innerHeight
      barRef.current?.style.setProperty('--progress', `${max > 0 ? (window.scrollY / max) * 100 : 0}%`)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Mobile menu: Escape closes, body scroll is locked, hidden panel is inert.
  useEffect(() => {
    if (panelRef.current) panelRef.current.inert = !open
    document.body.classList.toggle('no-scroll', open)
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    const onResize = () => window.innerWidth >= 900 && setOpen(false)
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
      document.body.classList.remove('no-scroll')
    }
  }, [open])

  const links = SECTION_IDS.map((id) => (
    <a
      key={id}
      href={`#${id}`}
      className={active === id ? 'is-active' : ''}
      aria-current={active === id ? 'true' : undefined}
      onClick={() => setOpen(false)}
    >
      {t.nav[id]}
    </a>
  ))

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''} ${open ? 'nav--open' : ''}`} ref={barRef}>
      <div className="nav__bar">
        <a className="nav__logo" href="#home" onClick={() => setOpen(false)}>ABOUBAKER</a>

        <nav className="nav__links" aria-label={t.a11y.main}>{links}</nav>

        <div className="nav__tools">
          <button type="button" className="icon-btn nav__palette" onClick={onOpenPalette} aria-label={t.a11y.palette} title="Ctrl/⌘ + K">
            <Command size={18} aria-hidden="true" />
          </button>
          <button type="button" className="icon-btn icon-btn--text" onClick={toggle} aria-label={t.a11y.language}>
            <Languages size={16} aria-hidden="true" />
            <span>{lang === 'en' ? 'FR' : 'EN'}</span>
          </button>
          <button
            type="button"
            className="icon-btn nav__burger"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.a11y.closeMenu : t.a11y.menu}
          >
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div className="nav__panel" id="mobile-menu" ref={panelRef}>
        <nav aria-label={t.a11y.main}>{links}</nav>
      </div>
    </header>
  )
}
