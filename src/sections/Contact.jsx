import { ArrowUpRight, Mail } from 'lucide-react'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import ContactForm from '../components/ContactForm'
import { GitHubIcon, LinkedInIcon, WhatsAppIcon } from '../components/BrandIcons'
import { useLang } from '../context/LangContext'
import { LINKS } from '../data/links'

export default function Contact() {
  const { t } = useLang()
  const c = t.contact
  const channels = [
    { key: 'email', label: c.emailLabel, value: LINKS.email, href: `mailto:${LINKS.email}`, Icon: Mail, external: false },
    { key: 'whatsapp', label: c.whatsappLabel, value: LINKS.whatsappDisplay, href: LINKS.whatsapp, Icon: WhatsAppIcon, external: true },
    { key: 'github', label: c.githubLabel, value: 'github.com/midoria99', href: LINKS.github, Icon: GitHubIcon, external: true },
    { key: 'linkedin', label: c.linkedinLabel, value: 'LinkedIn', href: LINKS.linkedin, Icon: LinkedInIcon, external: true },
  ]

  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="container contact">
        <Reveal className="contact__info">
          <SectionHeading id="contact-title" title={c.title} sub={c.sub} />
          <a className="btn btn--whatsapp contact__wa" href={LINKS.whatsapp} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon size={20} /> {c.whatsappCta}
          </a>
          <h3 className="contact__subtitle">{c.channels}</h3>
          <ul className="channels">
            {channels.map(({ key, label, value, href, Icon, external }) => (
              <li key={key}>
                <a
                  className={`channel channel--${key}`}
                  href={href}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  aria-label={`${label}: ${value}`}
                >
                  <span className="channel__icon"><Icon size={20} aria-hidden="true" /></span>
                  <span className="channel__text">
                    <strong>{label}</strong>
                    <span>{value}</span>
                  </span>
                  <ArrowUpRight size={18} className="channel__go" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={80}><ContactForm /></Reveal>
      </div>
    </section>
  )
}
