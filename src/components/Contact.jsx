import { useState } from 'react'
import { Mail, Phone } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './Icons'
import SectionHeading from './SectionHeading'
import { profile } from '../data/profile'

const contactItems = [
  { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { icon: Phone, label: 'Phone', value: profile.phone, href: profile.phoneHref },
  { icon: LinkedinIcon, label: 'LinkedIn', value: 'sai-durga-rao-kuntamukkala', href: profile.linkedin, external: true },
  { icon: GithubIcon, label: 'GitHub', value: 'SAIDURGARAO2004', href: profile.github, external: true },
]

const field =
  'mt-2 w-full rounded-xl border border-white/15 bg-ink px-4 py-3 text-white placeholder:text-white/35 focus:border-brand-500 focus:outline-none'

export default function Contact() {
  const [sent, setSent] = useState(false)

  // No backend: the form opens the visitor's email app with the message filled in.
  const handleSubmit = (e) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const subject = data.get('subject')
    const body = `${data.get('message')}\n\nFrom: ${data.get('name')} (${data.get('email')})`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  return (
    <section id="contact" className="bg-ink-2 py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading title="Contact">
          Hiring for an entry-level Full Stack, Backend or Frontend role? I&apos;d be glad to hear from you.
        </SectionHeading>

        <div className="grid gap-10 lg:grid-cols-2">
          <ul className="space-y-4">
            {contactItems.map(({ icon: Icon, label, value, href, external }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="flex items-center gap-4 rounded-2xl border border-white/10 bg-ink p-5 transition-colors hover:border-brand-500/60"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-600/20 text-brand-400">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm text-white/55">{label}</span>
                    <span className="block break-words font-medium">{value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <form onSubmit={handleSubmit} className="rounded-3xl border border-white/10 bg-ink p-6 sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block text-sm font-medium">
                Name
                <input name="name" type="text" required autoComplete="name" className={field} />
              </label>
              <label className="block text-sm font-medium">
                Email
                <input name="email" type="email" required autoComplete="email" className={field} />
              </label>
            </div>
            <label className="mt-5 block text-sm font-medium">
              Subject
              <input name="subject" type="text" required className={field} />
            </label>
            <label className="mt-5 block text-sm font-medium">
              Message
              <textarea name="message" rows="5" required className={field} />
            </label>
            <button
              type="submit"
              className="mt-6 w-full rounded-full bg-brand-600 px-6 py-3 font-bold transition-colors hover:bg-brand-500"
            >
              Open in my email app
            </button>
            <p className="mt-4 text-sm text-white/55" role="status">
              {sent
                ? 'Your email app should now be open with the message ready to send. If nothing opened, write to the email address on the left.'
                : 'This form has no server. It prepares an email in your email app, and you press send there.'}
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}
