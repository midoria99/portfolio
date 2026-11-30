import { useCallback, useEffect, useRef, useState } from 'react'
import Starfield from './components/Starfield'
import Intro from './components/Intro'
import Navbar from './components/Navbar'
import CommandPalette from './components/CommandPalette'
import FloatingActions from './components/FloatingActions'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Services from './sections/Services'
import Dashboard from './sections/Dashboard'
import TerminalSection from './sections/TerminalSection'
import Journey from './sections/Journey'
import Contact from './sections/Contact'
import Footer from './sections/Footer'
import { useLang } from './context/LangContext'

function introAlreadySeen() {
  try {
    return sessionStorage.getItem('intro-seen') === '1' || matchMedia('(prefers-reduced-motion: reduce)').matches
  } catch { return false }
}

export default function App() {
  const { t } = useLang()
  const [introDone, setIntroDone] = useState(introAlreadySeen)
  const [paletteOpen, setPaletteOpen] = useState(false)
  const terminalInput = useRef(null)

  const finishIntro = useCallback(() => {
    try { sessionStorage.setItem('intro-seen', '1') } catch { /* ignore */ }
    setIntroDone(true)
  }, [])

  // Ctrl/⌘ + K toggles the command palette.
  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPaletteOpen((o) => !o)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const openTerminal = useCallback(() => {
    document.getElementById('terminal')?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
    setTimeout(() => terminalInput.current?.focus({ preventScroll: true }), 600)
  }, [])

  return (
    <div className={introDone ? 'app is-ready' : 'app'}>
      <Starfield />
      {!introDone && <Intro onDone={finishIntro} />}
      <a className="skip-link" href="#main">{t.a11y.skipToContent}</a>
      <Navbar onOpenPalette={() => setPaletteOpen(true)} />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Services />
        <Dashboard />
        <TerminalSection inputRef={terminalInput} />
        <Journey />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} onOpenTerminal={openTerminal} />
    </div>
  )
}
