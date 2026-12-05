import { GraduationCap } from 'lucide-react'
import SectionHeading from './SectionHeading'

const education = [
  {
    title: 'B.Tech in Information Technology',
    place: 'Usha Rama College of Engineering and Technology',
    period: '2022 to 2026',
    score: 'CGPA 8.52',
  },
  { title: 'Intermediate (MPC)', place: '', period: '', score: 'CGPA 7.14' },
  { title: 'SSC', place: '', period: '', score: 'CGPA 10.0' },
]

export default function Education() {
  return (
    <section id="education" className="bg-ink-2 py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading title="Education" />
        <ol className="relative space-y-6 border-l-2 border-brand-700 pl-8 sm:pl-10">
          {education.map((e) => (
            <li key={e.title} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[45px] top-5 grid h-6 w-6 place-items-center rounded-full border-4 border-ink-2 bg-brand-500 sm:-left-[53px]"
              />
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-ink p-6">
                <div className="flex items-start gap-4">
                  <GraduationCap className="mt-1 h-6 w-6 shrink-0 text-brand-400" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-xl font-bold">{e.title}</h3>
                    {e.place && <p className="mt-1 text-white/70">{e.place}</p>}
                    {e.period && <p className="mt-1 text-sm text-white/55">{e.period}</p>}
                  </div>
                </div>
                <p className="rounded-full bg-brand-600/20 px-4 py-1.5 font-bold text-brand-400">{e.score}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
