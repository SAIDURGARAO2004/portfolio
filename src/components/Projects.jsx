import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import { GithubIcon } from './Icons'
import SectionHeading from './SectionHeading'
import { projects } from '../data/projects'

function ProjectCard({ project, index }) {
  const { title, subtitle, description, tech, features, repo, live } = project

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -6 }}
      className="flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-ink-2 transition-colors hover:border-brand-500/60"
    >
      <div className="bg-gradient-to-br from-brand-700 to-brand-900 px-7 pb-6 pt-8">
        <p className="text-sm font-medium text-white/75">{subtitle}</p>
        <h3 className="mt-1 font-display text-2xl font-bold leading-tight">{title}</h3>
      </div>

      <div className="flex flex-1 flex-col p-7">
        <p className="leading-relaxed text-white/75">{description}</p>

        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies used">
          {tech.map((t) => (
            <li key={t} className="rounded-full bg-brand-600/20 px-3 py-1 text-sm font-medium text-brand-400">
              {t}
            </li>
          ))}
        </ul>

        <h4 className="mt-6 font-display text-base font-bold">Key features</h4>
        <ul className="mt-3 space-y-2 text-sm leading-relaxed text-white/75">
          {features.map((f) => (
            <li key={f} className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" aria-hidden="true" />
              {f}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap gap-3 pt-7">
          {repo ? (
            <a
              href={repo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-ink transition hover:bg-white/85"
            >
              <GithubIcon className="h-4 w-4" />
              GitHub repository
            </a>
          ) : (
            <button
              type="button"
              disabled
              title="Add the repository URL in src/data/projects.js"
              className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-dashed border-white/25 px-5 py-2.5 text-sm font-bold text-white/50"
            >
              <GithubIcon className="h-4 w-4" />
              Repository link coming soon
            </button>
          )}
          {live && (
            <a
              href={live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-bold transition hover:bg-brand-500"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              Live demo
            </a>
          )}
        </div>
      </div>
    </motion.article>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading title="Projects">
          Three applications that cover authentication, relational databases, approval workflows and an
          AI-backed chat.
        </SectionHeading>
        <div className="grid gap-6 lg:grid-cols-3">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
