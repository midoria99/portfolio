# Aboubaker | Software Developer & Digital Creator

Personal portfolio built with **React 18 + Vite + JavaScript (JSX) + CSS3**, with **Lucide React** for UI icons.
Bilingual (English / French), fully responsive, dark galaxy theme, and a contact form that sends real email through EmailJS.

## Quick start

Requires Node.js 18 or newer.

```bash
npm install
cp .env.example .env     # then fill in your EmailJS values (see below)
npm run dev              # http://localhost:5173
```

Production build:

```bash
npm run build            # outputs to dist/
npm run preview          # serve the build locally
```

## Contact form: real email with EmailJS

The form sends through EmailJS (a client-side email service), so no backend is needed.
**The form never shows "sent" unless EmailJS confirms delivery.** If it is not configured, or EmailJS rejects the request, the visitor sees an error and a WhatsApp fallback button.

### 1. Create the EmailJS account and service
1. Sign up at <https://www.emailjs.com> (free plan is enough).
2. **Email Services → Add New Service** → connect the Gmail account you want to send *from*. Copy the **Service ID**.

### 2. Create the template
**Email Templates → Create New Template**, then set:

| Field | Value |
| --- | --- |
| **To Email** | `aboubakermoumma@gmail.com` |
| **Reply To** | `{{reply_to}}` |
| **From Name** | `{{from_name}}` |
| **Subject** | `Portfolio: {{subject}}` |

Body (adapt freely):

```
New message from your portfolio

Name:    {{from_name}}
Email:   {{from_email}}
Subject: {{subject}}

{{message}}
```

Variables sent by the site: `from_name`, `from_email`, `reply_to`, `subject`, `message`, `to_email`.
Copy the **Template ID**.

### 3. Get the public key
**Account → General → Public Key**. 

### 4. Fill in `.env`

```
VITE_EMAILJS_SERVICE_ID=service_xxxxxxx
VITE_EMAILJS_TEMPLATE_ID=template_xxxxxxx
VITE_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxxxxx
```

Restart `npm run dev` after editing `.env`. Send yourself a test message.

### Security notes
- Service ID, Template ID and Public Key are **public identifiers by design** (EmailJS runs in the browser). Vite embeds them in the built JavaScript, which is expected.
- **Never put your EmailJS private key in this project.** The code does not use it.
- `.env` is git-ignored; only `.env.example` is committed.
- To limit abuse, in the EmailJS dashboard restrict allowed origins/domains to your own site and keep the monthly quota in check. The form also has a hidden honeypot field and a 30-second resend cooldown.

### Deploying (Netlify, Vercel, Cloudflare Pages…)
Add the same three `VITE_EMAILJS_*` variables in the host's environment settings **before building**. Vite reads them at build time.

## Project structure

```
src/
├── assets/          portrait.jpg
├── components/      Navbar, Intro, Starfield, ContactForm, SocialLinks, FloatingActions,
│                    CommandPalette, ProjectModal, Reveal, BrandIcons, SectionHeading
├── context/         LangContext (EN/FR)
├── data/            links.js (all URLs/contact), portfolio.js (skills, projects), translations.js
├── hooks/           useReveal, useActiveSection
├── sections/        Hero, About, Skills, Projects, Services, Dashboard,
│                    TerminalSection, Journey, Contact, Footer
├── services/        sendEmail.js (EmailJS REST call)
├── styles/          tokens.css, base.css, background.css, components.css, sections.css
├── App.jsx
└── main.jsx
```

## Editing content
- **Links, email, WhatsApp number:** `src/data/links.js`
- **All text (EN and FR), projects copy, services, timeline:** `src/data/translations.js`
- **Skills and project metadata:** `src/data/portfolio.js`
- **Colours, type scale, spacing:** `src/styles/tokens.css`

## Things to check before you publish
- **LinkedIn link.** The URL you supplied points to LinkedIn's *profile settings* page (`/public-profile/settings/`), which visitors cannot use. Replace `linkedin` in `src/data/links.js` with your public profile URL, usually `https://www.linkedin.com/in/your-handle`.
- **Project screenshots / repo links.** Project cards use placeholder previews, as in the original. Add real links when you have them.
- **Fonts.** Space Grotesk, Inter and JetBrains Mono load from Google Fonts. The site falls back to system fonts if they are unavailable.

## Accessibility and performance
- Respects `prefers-reduced-motion` (no intro, no reveal, static stars).
- Skip link, visible focus rings, labelled icon buttons, `aria-live` form feedback, focus-trapped dialogs.
- Starfield pauses when the tab is hidden; canvas resolution is capped at 2×.
- Touch targets are at least 44px.
