import { Award } from 'lucide-react'
import SectionHeading from './SectionHeading'

const certifications = [
  {
    title: 'Long Term Internship Completion Certificate on "Full Stack Web Development"',
    issuer: 'Edubot Software Services',
    year: '2026',
  },
  {
    title: 'Web Full Stack Developer Virtual Internship',
    issuer: 'EduSkills Academy',
    year: '2025',
  },
  {
    title: 'Data Analysis Using Python',
    issuer: 'APSSDC',
    year: '2024',
  },
  {
    title: 'Introduction to Industry 4.0 and Industrial Internet of Things',
    issuer: 'NPTEL',
    year: '2024',
  },
]

export default function Certifications() {
  return (
    <section id="certifications" className="py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading title="Certifications" />
        <ul className="grid gap-5 md:grid-cols-2">
          {certifications.map((c) => (
            <li
              key={c.title}
              className="flex items-start gap-5 rounded-2xl border border-white/10 bg-ink-2 p-6 transition-colors hover:border-brand-500/60"
            >
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-brand-600/20 text-brand-400">
                <Award className="h-7 w-7" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-lg font-bold leading-snug">{c.title}</h3>
                <p className="mt-1 text-white/70">
                  {c.issuer}, {c.year}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}