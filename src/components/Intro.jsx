import { useCallback, useEffect, useState } from 'react'
import { useLang } from '../context/LangContext'

/** Short branded opener. Shown once per session, auto-dismisses, and can be skipped. */
export default function Intro({ onDone }) {
  const { t } = useLang()
  const [leaving, setLeaving] = useState(false)

  const close = useCallback(() => {
    setLeaving((was) => {
      if (!was) setTimeout(onDone, 650)
      return true
    })
  }, [onDone])

  useEffect(() => {
    document.body.classList.add('no-scroll')
    const auto = setTimeout(close, 3600)
    const onKey = (e) => e.key === 'Escape' && close()
    window.addEventListener('keydown', onKey)
    return () => {
      clearTimeout(auto)
      window.removeEventListener('keydown', onKey)
      document.body.classList.remove('no-scroll')
    }
  }, [close])

  return (
    <div className={`intro ${leaving ? 'intro--leaving' : ''}`} role="dialog" aria-modal="true" aria-label="Aboubaker">
      <button type="button" className="btn btn--ghost intro__skip" onClick={close}>{t.intro.skip}</button>
      <div className="intro__center">
        <div className="intro__glow" aria-hidden="true" />
        <h1 className="intro__name">ABOUBAKER</h1>
        <p className="intro__welcome">{t.intro.welcome}</p>
        <button type="button" className="btn btn--primary intro__enter" onClick={close} autoFocus>{t.intro.enter}</button>
      </div>
    </div>
  )
}
