import { useEffect, useMemo, useRef, useState } from 'react'
import { useLang } from '../context/LangContext'
import { SECTION_IDS, LINKS } from '../data/links'

export default function CommandPalette({ open, onClose, onOpenTerminal }) {
  const { t, toggle } = useLang()
  const ref = useRef(null)
  const inputRef = useRef(null)
  const [query, setQuery] = useState('')
  const [index, setIndex] = useState(0)

  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })

  const actions = useMemo(() => [
    ...SECTION_IDS.map((id) => ({ label: `${t.palette.go} ${t.nav[id]}`, run: () => go(id) })),
    { label: `${t.palette.go} ${t.journey.title}`, run: () => go('journey') },
    { label: t.palette.terminal, run: onOpenTerminal },
    { label: t.palette.language, run: toggle },
    { label: 'WhatsApp', run: () => window.open(LINKS.whatsapp, '_blank', 'noopener,noreferrer') },
  ], [t, toggle, onOpenTerminal])

  const results = actions.filter((a) => a.label.toLowerCase().includes(query.toLowerCase()))

  useEffect(() => {
    const dlg = ref.current
    if (!dlg) return
    if (open && !dlg.open) {
      setQuery(''); setIndex(0)
      dlg.showModal()
      inputRef.current?.focus()
    } else if (!open && dlg.open) dlg.close()
  }, [open])

  const run = (i) => {
    const a = results[i]
    if (!a) return
    onClose()
    setTimeout(a.run, 60)
  }

  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      const n = Math.max(1, results.length)
      setIndex((i) => (i + (e.key === 'ArrowDown' ? 1 : -1) + n) % n)
    } else if (e.key === 'Enter') {
      e.preventDefault()
      run(index)
    }
  }

  return (
    <dialog ref={ref} className="dialog palette" aria-label={t.palette.label} onClose={onClose} onClick={(e) => e.target === ref.current && onClose()}>
      <input
        ref={inputRef}
        className="palette__input"
        role="combobox"
        aria-expanded="true"
        aria-controls="palette-list"
        aria-activedescendant={results[index] ? `pal-${index}` : undefined}
        placeholder={t.palette.placeholder}
        value={query}
        onChange={(e) => { setQuery(e.target.value); setIndex(0) }}
        onKeyDown={onKeyDown}
        autoComplete="off"
      />
      <ul className="palette__list" id="palette-list" role="listbox">
        {results.length === 0 && <li className="palette__none">{t.palette.none}</li>}
        {results.map((a, i) => (
          <li key={a.label} role="option" id={`pal-${i}`} aria-selected={i === index}>
            <button type="button" tabIndex={-1} onClick={() => run(i)} onMouseEnter={() => setIndex(i)}>{a.label}</button>
          </li>
        ))}
      </ul>
    </dialog>
  )
}
