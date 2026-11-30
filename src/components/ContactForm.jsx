import { useRef, useState } from 'react'
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react'
import { useLang } from '../context/LangContext'
import { EmailNotConfiguredError, sendContactEmail } from '../services/sendEmail'
import { LINKS } from '../data/links'
import { WhatsAppIcon } from './BrandIcons'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const COOLDOWN_MS = 30000
const EMPTY = { name: '', email: '', subject: '', message: '' }

export default function ContactForm() {
  const { t } = useLang()
  const f = t.contact.form
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | success | error | unconfigured | wait
  const lastSent = useRef(0)
  const honeypot = useRef(null)

  const validate = (v) => {
    const e = {}
    if (!v.name.trim()) e.name = f.errRequired
    else if (v.name.trim().length < 2) e.name = f.errName
    if (!v.email.trim()) e.email = f.errRequired
    else if (!EMAIL_RE.test(v.email.trim())) e.email = f.errEmail
    if (!v.subject.trim()) e.subject = f.errRequired
    if (!v.message.trim()) e.message = f.errRequired
    else if (v.message.trim().length < 10) e.message = f.errMessage
    return e
  }

  const onChange = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }))
    if (status !== 'sending' && status !== 'idle') setStatus('idle')
  }

  const onBlur = (e) => {
    const { name } = e.target
    const err = validate(values)[name]
    setErrors((er) => ({ ...er, [name]: err }))
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    if (status === 'sending') return
    if (honeypot.current?.value) return // bots fill hidden fields; humans never see it

    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length) {
      document.getElementById(`cf-${Object.keys(found)[0]}`)?.focus()
      return
    }
    if (Date.now() - lastSent.current < COOLDOWN_MS) { setStatus('wait'); return }

    setStatus('sending')
    try {
      await sendContactEmail({
        name: values.name.trim(), email: values.email.trim(),
        subject: values.subject.trim(), message: values.message.trim(),
      })
      lastSent.current = Date.now()
      setValues(EMPTY)
      setStatus('success')
    } catch (err) {
      if (err instanceof EmailNotConfiguredError) setStatus('unconfigured')
      else { console.error('[contact form]', err); setStatus('error') }
    }
  }

  const field = (name, label, props = {}) => {
    const Tag = props.rows ? 'textarea' : 'input'
    return (
      <div className={`field ${errors[name] ? 'field--error' : ''}`}>
        <label htmlFor={`cf-${name}`}>{label}</label>
        <Tag
          id={`cf-${name}`} name={name} value={values[name]} onChange={onChange} onBlur={onBlur}
          aria-invalid={errors[name] ? 'true' : 'false'}
          aria-describedby={errors[name] ? `cf-${name}-err` : undefined}
          disabled={status === 'sending'}
          {...props}
        />
        <p className="field__err" id={`cf-${name}-err`} role={errors[name] ? 'alert' : undefined}>{errors[name] || ''}</p>
      </div>
    )
  }

  const sending = status === 'sending'
  const failed = status === 'error' || status === 'unconfigured'

  return (
    <form className="form glass" onSubmit={onSubmit} noValidate>
      <h3>{f.title}</h3>
      {field('name', f.name, { autoComplete: 'name' })}
      {field('email', f.email, { type: 'email', autoComplete: 'email', inputMode: 'email' })}
      {field('subject', f.subject, { autoComplete: 'off' })}
      {field('message', f.message, { rows: 5 })}

      <div className="form__hp" aria-hidden="true">
        <label>Company<input ref={honeypot} name="company" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <button className="btn btn--primary form__send" type="submit" disabled={sending}>
        {sending ? <Loader2 className="spin" size={18} aria-hidden="true" /> : <Send size={18} aria-hidden="true" />}
        {sending ? f.sending : f.send}
      </button>

      <div className="form__status" aria-live="polite">
        {status === 'success' && (
          <p className="notice notice--ok" role="status"><CheckCircle2 size={18} aria-hidden="true" /> {f.success}</p>
        )}
        {status === 'wait' && <p className="notice notice--warn" role="status"><AlertCircle size={18} aria-hidden="true" /> {f.wait}</p>}
        {failed && (
          <div className="notice notice--err" role="alert">
            <p><AlertCircle size={18} aria-hidden="true" /> {status === 'unconfigured' ? f.unconfigured : f.error}</p>
            <a className="btn btn--whatsapp" href={LINKS.whatsapp} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon size={18} /> {t.contact.whatsappCta}
            </a>
          </div>
        )}
      </div>
    </form>
  )
}
