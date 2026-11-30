import { useEffect, useRef, useState } from 'react'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { useLang } from '../context/LangContext'
import { LINKS } from '../data/links'
import { PROJECTS, SKILLS } from '../data/portfolio'

const COMMANDS = ['help', 'about', 'skills', 'projects', 'contact', 'github', 'clear']

export default function TerminalSection({ inputRef }) {
  const { t } = useLang()
  const [lines, setLines] = useState([])
  const [value, setValue] = useState('')
  const outRef = useRef(null)

  useEffect(() => { if (outRef.current) outRef.current.scrollTop = outRef.current.scrollHeight }, [lines])

  const answer = (cmd) => {
    switch (cmd) {
      case 'help': return t.terminal.help
      case 'about': return t.about.p1
      case 'skills':
        return SKILLS.flatMap((g) => g.items).map(([n, u]) => (u ? n : `${n} (${t.skills.learn})`)).join(', ')
      case 'projects':
        return PROJECTS.map((p) => `${t.projects.items[p.id].name} — ${p.done ? t.projects.done : t.projects.planned}`).join('\n')
      case 'contact':
        return `Email: ${LINKS.email}\nWhatsApp: ${LINKS.whatsapp}\nGitHub: ${LINKS.github}`
      case 'github': return LINKS.github
      default: return t.terminal.notFound.replace('{c}', cmd)
    }
  }

  const run = (raw) => {
    const cmd = raw.trim().toLowerCase()
    if (cmd === 'clear') { setLines([]); return }
    if (!cmd) return
    setLines((l) => [...l, { cmd, out: answer(cmd) }])
  }

  return (
    <section id="terminal" className="section" aria-labelledby="terminal-title">
      <div className="container">
        <Reveal><SectionHeading id="terminal-title" title={t.terminal.title} /></Reveal>
        <Reveal className="terminal glass">
          <div className="terminal__bar" aria-hidden="true"><i /><i /><i /></div>
          <pre className="terminal__out" ref={outRef} role="log" aria-live="polite" tabIndex={0}>
            {t.terminal.hint + '\n\n'}
            {lines.map((l, i) => `$ ${l.cmd}\n${l.out}\n\n`).join('')}
          </pre>
          <form className="terminal__form" autoComplete="off" onSubmit={(e) => { e.preventDefault(); run(value); setValue('') }}>
            <span aria-hidden="true">$</span>
            <input
              ref={inputRef}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder={t.terminal.placeholder}
              aria-label={t.terminal.label}
              autoCapitalize="off"
              spellCheck="false"
            />
          </form>
          <div className="terminal__chips">
            {COMMANDS.map((c) => <button key={c} type="button" onClick={() => run(c)}>{c}</button>)}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
