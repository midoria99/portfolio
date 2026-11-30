import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import { useLang } from '../context/LangContext'
import { LINKS } from '../data/links'
import { GitHubIcon } from './BrandIcons'

export default function ProjectModal({ project, onClose }) {
  const { t } = useLang()
  const ref = useRef(null)

  useEffect(() => {
    const dlg = ref.current
    if (!dlg) return
    if (project && !dlg.open) dlg.showModal()
    if (!project && dlg.open) dlg.close()
  }, [project])

  const copy = project ? t.projects.items[project.id] : null

  return (
    <dialog ref={ref} className="dialog modal" onClose={onClose} onClick={(e) => e.target === ref.current && onClose()} aria-labelledby="modal-title">
      {project && (
        <div className="modal__body">
          <button type="button" className="icon-btn modal__x" onClick={onClose} aria-label={t.projects.close}><X size={18} aria-hidden="true" /></button>
          <span className={`status ${project.done ? '' : 'status--plan'}`}>{project.done ? t.projects.done : t.projects.planned}</span>
          <h3 id="modal-title">{copy.name}</h3>
          <p className="muted">{copy.desc}</p>
          <ul className="chips">{project.tech.map((x) => <li key={x} className="chip">{x}</li>)}</ul>
          <h4>{t.projects.featuresTitle}</h4>
          <ul className="modal__features">{copy.features.map((f) => <li key={f}>{f}</li>)}</ul>
          <p className="muted small">{t.projects.note}</p>
          <div className="modal__actions">
            <a className="btn btn--primary" href={LINKS.github} target="_blank" rel="noopener noreferrer"><GitHubIcon size={18} /> {t.projects.viewGithub}</a>
            <button type="button" className="btn" onClick={onClose}>{t.projects.close}</button>
          </div>
        </div>
      )}
    </dialog>
  )
}
