import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { WhatsAppIcon } from './BrandIcons'
import { LINKS } from '../data/links'
import { useLang } from '../context/LangContext'

export default function FloatingActions() {
  const { t } = useLang()
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 700)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="fab-stack">
      <button
        type="button"
        className={`fab fab--top ${showTop ? 'is-visible' : ''}`}
        aria-label={t.a11y.backToTop}
        tabIndex={showTop ? 0 : -1}
        onClick={() => window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })}
      >
        <ArrowUp size={20} aria-hidden="true" />
      </button>
      <a
        className="fab fab--whatsapp"
        href={LINKS.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.a11y.whatsappFab}
      >
        <WhatsAppIcon size={28} />
      </a>
    </div>
  )
}
