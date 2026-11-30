import { GitHubIcon, LinkedInIcon, WhatsAppIcon } from './BrandIcons'
import { LINKS } from '../data/links'
import { useLang } from '../context/LangContext'

// Exactly three profiles: LinkedIn, GitHub, WhatsApp. No others.
export default function SocialLinks({ className = '' }) {
  const { t } = useLang()
  const items = [
    { key: 'linkedin', label: 'LinkedIn', href: LINKS.linkedin, Icon: LinkedInIcon },
    { key: 'github', label: 'GitHub', href: LINKS.github, Icon: GitHubIcon },
    { key: 'whatsapp', label: 'WhatsApp', href: LINKS.whatsapp, Icon: WhatsAppIcon },
  ]
  return (
    <ul className={`social ${className}`.trim()} aria-label={t.a11y.social}>
      {items.map(({ key, label, href, Icon }) => (
        <li key={key}>
          <a
            className={`social__link social__link--${key}`}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            title={label}
          >
            <Icon size={22} />
          </a>
        </li>
      ))}
    </ul>
  )
}
