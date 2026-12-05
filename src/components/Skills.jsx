import { motion } from 'framer-motion'
import { Database, Layout, Server, Wrench } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { skillGroups } from '../data/skills'

const icons = { layout: Layout, server: Server, database: Database, wrench: Wrench }

export default function Skills() {
  return (
    <section id="skills" className="bg-ink-2 py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading title="Technical skills" />
        <div className="grid gap-5 md:grid-cols-2">
          {skillGroups.map((group) => {
            const Icon = icons[group.icon]
            return (
              <motion.article
                key={group.title}
                whileHover={{ y: -4 }}
                className="rounded-2xl border border-white/10 bg-ink p-6 transition-colors hover:border-brand-500/60"
              >
                <div className="flex items-center gap-4">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-600/20 text-brand-400">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-bold">{group.title}</h3>
                    <p className="text-sm text-white/60">{group.note}</p>
                  </div>
                </div>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li key={item} className="rounded-full border border-white/15 px-3.5 py-1.5 text-sm font-medium">
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
