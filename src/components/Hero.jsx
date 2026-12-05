import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Download, Mail } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './Icons'
import { profile } from '../data/profile'

function Portrait() {
  const [failed, setFailed] = useState(false)

  return (
    <div className="relative mx-auto w-full max-w-xs lg:max-w-sm">
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="relative aspect-square overflow-hidden rounded-full border-[6px] border-brand-500 bg-black shadow-[0_0_70px_rgba(225,29,46,0.35)]"
      >
        {failed ? (
          <div className="flex h-full flex-col items-center justify-center gap-4 p-8 text-center">
            <svg viewBox="0 0 120 120" className="h-32 w-32 text-white/25" fill="currentColor" aria-hidden="true">
              <circle cx="60" cy="42" r="22" />
              <path d="M16 112c0-26 19-44 44-44s44 18 44 44v8H16Z" />
            </svg>
            <p className="max-w-[16rem] text-sm text-white/60">
              Add your photo at <code className="text-brand-400">public/images/profile.jpg</code>
            </p>
          </div>
        ) : (
          <img
            src={profile.portrait}
            alt={`Portrait of ${profile.name}`}
            width="900"
            height="900"
            decoding="async"
            fetchPriority="high"
            onError={() => setFailed(true)}
            className="h-full w-full scale-[1.22] object-cover"
          />
        )}
      </motion.div>
    </div>
  )
}

const facts = [
  { value: '8 months', label: 'Full Stack internship at Edu Bot' },
  { value: '12+', label: 'REST APIs built and tested' },
  { value: '8.52', label: 'B.Tech IT CGPA' },
]

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setRoleIndex((i) => (i + 1) % profile.roles.length), 2600)
    return () => clearInterval(t)
  }, [])

  const enter = (delay) => ({
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay },
  })

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[radial-gradient(ellipse_at_85%_10%,var(--color-brand-900),transparent_55%)] pb-20 pt-32 sm:pt-36"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <motion.p {...enter(0)} className="text-lg text-white/70">
            Hello, I&apos;m
          </motion.p>

          <motion.h1
            {...enter(0.1)}
            className="mt-2 font-display text-[clamp(3.25rem,10vw,7rem)] font-extrabold leading-[0.95] tracking-tight"
          >
            {profile.name}
          </motion.h1>

          <motion.div {...enter(0.2)} className="mt-5">
            <span className="sr-only">Full Stack Developer and Backend Developer</span>
            <div aria-hidden="true" className="h-10 overflow-hidden font-display text-2xl font-bold text-brand-400 sm:text-3xl">
              <AnimatePresence mode="wait">
                <motion.span
                  key={roleIndex}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.3 }}
                  className="block"
                >
                  {profile.roles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </motion.div>

          <motion.p {...enter(0.3)} className="mt-5 max-w-xl text-lg leading-relaxed text-white/75">
            I build secure, scalable and efficient web applications with Node.js, Express, React and
            relational databases, and I&apos;m looking for my first full-time developer role.
          </motion.p>

          <motion.div {...enter(0.4)} className="mt-8 flex flex-wrap gap-3">
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href="#projects"
              className="rounded-full bg-brand-600 px-6 py-3 font-bold transition-colors hover:bg-brand-500"
            >
              View My Projects
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 font-bold transition-colors hover:border-white hover:bg-white/5"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Contact Me
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href={profile.resume}
              download
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 font-bold transition-colors hover:border-white hover:bg-white/5"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download Resume
            </motion.a>
          </motion.div>

          <motion.div {...enter(0.5)} className="mt-8 flex items-center gap-3">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile (opens in a new tab)"
              className="grid h-11 w-11 place-items-center rounded-full border border-white/20 transition hover:border-brand-500 hover:bg-brand-600"
            >
              <LinkedinIcon />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile (opens in a new tab)"
              className="grid h-11 w-11 place-items-center rounded-full border border-white/20 transition hover:border-brand-500 hover:bg-brand-600"
            >
              <GithubIcon />
            </a>
          </motion.div>

          <motion.dl {...enter(0.6)} className="mt-12 grid max-w-xl grid-cols-3 gap-4 border-t border-white/10 pt-6">
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="font-display text-2xl font-extrabold sm:text-3xl">{f.value}</dt>
                <dd className="mt-1 text-sm leading-snug text-white/60">{f.label}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }}>
          <Portrait />
        </motion.div>
      </div>
    </section>
  )
}
