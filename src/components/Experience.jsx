import { Briefcase, CalendarDays, MapPin } from 'lucide-react'
import SectionHeading from './SectionHeading'

const stats = [
  { value: '12+', label: 'RESTful APIs built and tested' },
  { value: '25%', label: 'faster API response time' },
  { value: '100+', label: 'user records secured with JWT' },
  { value: '30%', label: 'better workflow efficiency' },
  { value: '15+', label: 'debugging issues resolved' },
]

const achievements = [
  'Built and tested 12+ RESTful APIs using Node.js and Express.js.',
  'Reduced API response time by 25% through query optimization.',
  'Implemented JWT-based authentication securing 100+ user records.',
  'Integrated frontend and backend modules, improving workflow efficiency by 30%.',
  'Managed version control using Git and resolved 15+ debugging issues.',
]

export default function Experience() {
  return (
    <section id="experience" className="py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading title="Experience" />

        <div className="relative border-l-2 border-brand-700 pl-8 sm:pl-10">
          <span
            aria-hidden="true"
            className="absolute -left-[11px] top-2 h-5 w-5 rounded-full border-4 border-ink bg-brand-500"
          />
          <div className="rounded-3xl border border-white/10 bg-ink-2 p-6 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h3 className="font-display text-2xl font-bold sm:text-3xl">Full Stack Developer Intern</h3>
                <p className="mt-1 flex items-center gap-2 text-lg text-brand-400">
                  <Briefcase className="h-5 w-5" aria-hidden="true" />
                  Edu Bot Software &amp; Services
                </p>
              </div>
              <div className="space-y-1 text-sm text-white/65">
                <p className="flex items-center gap-2">
                  <CalendarDays className="h-4 w-4" aria-hidden="true" />
                  August 2025 to March 2026
                </p>
                <p className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  Vijayawada
                </p>
              </div>
            </div>

            <dl className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
              {stats.map((s) => (
                <div key={s.label} className="rounded-xl bg-ink p-4">
                  <dt className="font-display text-3xl font-extrabold text-brand-400">{s.value}</dt>
                  <dd className="mt-1 text-sm leading-snug text-white/70">{s.label}</dd>
                </div>
              ))}
            </dl>

            <ul className="mt-8 space-y-3">
              {achievements.map((a) => (
                <li key={a} className="flex gap-3 leading-relaxed text-white/80">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" aria-hidden="true" />
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
