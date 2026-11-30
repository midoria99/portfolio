// Sends the contact form through EmailJS' REST endpoint (no extra dependency).
//
// The service ID, template ID and public key are *public* identifiers by design.
// No private key is ever used or stored in this project.
// The recipient (aboubakermoumma@gmail.com) is set in the EmailJS template's "To Email" field.

const ENDPOINT = 'https://api.emailjs.com/api/v1.0/email/send'

const env = import.meta.env
export const emailConfig = {
  serviceId: env.VITE_EMAILJS_SERVICE_ID,
  templateId: env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: env.VITE_EMAILJS_PUBLIC_KEY,
}

export const isEmailConfigured = () => Boolean(emailConfig.serviceId && emailConfig.templateId && emailConfig.publicKey)

export class EmailNotConfiguredError extends Error {
  constructor() {
    super('EmailJS environment variables are missing (see .env.example).')
    this.name = 'EmailNotConfiguredError'
  }
}

export async function sendContactEmail({ name, email, subject, message }) {
  if (!isEmailConfigured()) throw new EmailNotConfiguredError()

  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 15000)

  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        service_id: emailConfig.serviceId,
        template_id: emailConfig.templateId,
        user_id: emailConfig.publicKey,
        template_params: {
          from_name: name,
          from_email: email,
          reply_to: email,
          subject,
          message,
          to_email: 'aboubakermoumma@gmail.com',
        },
      }),
    })
    // EmailJS answers 200 "OK" on success. Anything else is a real delivery failure.
    if (!res.ok) {
      const detail = await res.text().catch(() => '')
      throw new Error(`EmailJS responded ${res.status}: ${detail}`)
    }
  } finally {
    clearTimeout(timeout)
  }
}
