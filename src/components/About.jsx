import { Briefcase, Database, GraduationCap, Network, Server, ShieldCheck } from 'lucide-react'
import SectionHeading from './SectionHeading'

const highlights = [
  { icon: GraduationCap, title: 'IT graduate', text: 'B.Tech in Information Technology, 2026' },
  { icon: Briefcase, title: 'Internship experience', text: 'Full Stack Developer Intern, Aug 2025 to Mar 2026' },
  { icon: Server, title: 'Backend development', text: 'Node.js and Express.js services' },
  { icon: Network, title: 'REST APIs', text: '12+ APIs built and tested' },
  { icon: Database, title: 'Database management', text: 'MySQL and PostgreSQL' },
  { icon: ShieldCheck, title: 'Authentication', text: 'JWT-based login and role-based access' },
]

export default function About() {
  return (
    <section id="about" className="bg-ink-2 py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading title="About me" />
        <div className="grid gap-12 lg:grid-cols-2">
          <div className="space-y-5 text-lg leading-relaxed text-white/75">
            <p>
              I&apos;m an Information Technology graduate who spent eight months as a Full Stack Developer
              Intern at Edu Bot Software &amp; Services in Vijayawada. There I built and tested REST APIs
              with Node.js and Express.js, added JWT authentication and worked on query optimization to
              make responses faster.
            </p>
            <p>
              Backend work is what I enjoy most: designing APIs, modelling relational data and securing
              access. I build the React and Tailwind CSS front ends that go with them, so I can take a
              feature from the database to the screen.
            </p>
            <p>
              I&apos;m looking for an entry-level Full Stack, Backend or Frontend role where I can keep
              building applications that are scalable and easy to maintain.
            </p>
          </div>

          <ul className="grid gap-4 sm:grid-cols-2">
            {highlights.map(({ icon: Icon, title, text }) => (
              <li key={title} className="rounded-2xl border border-white/10 bg-ink p-5 transition-colors hover:border-brand-500/60">
                <Icon className="h-6 w-6 text-brand-400" aria-hidden="true" />
                <h3 className="mt-3 font-display text-lg font-bold">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-white/65">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
