import SocialLinks from '../components/SocialLinks'
import { useLang } from '../context/LangContext'
import { SECTION_IDS } from '../data/links'

export default function Footer() {
  const { t } = useLang()
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <a className="nav__logo" href="#home">ABOUBAKER</a>
          <p className="muted">{t.footer.tagline}</p>
        </div>
        <nav className="footer__nav" aria-label="Footer">
          {SECTION_IDS.filter((id) => id !== 'home').map((id) => <a key={id} href={`#${id}`}>{t.nav[id]}</a>)}
        </nav>
        <div className="footer__social">
          <p className="muted small">{t.footer.follow}</p>
          <SocialLinks />
        </div>
      </div>
      <p className="footer__legal muted small">© {new Date().getFullYear()} Aboubaker · {t.footer.built}</p>
    </footer>
  )
}
