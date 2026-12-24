import { motion } from 'framer-motion'
import useReducedMotion from '../useReducedMotion'
import { content } from '../content'
import { EASE, LineReveal } from './Reveal'
import Footprint from './Footprint'

export default function Hero() {
  const reduced = useReducedMotion()
  const { person, links, heroIntro } = content
  return (
    <section
      id="top"
      className="mx-auto flex min-h-[92svh] max-w-6xl flex-col justify-center px-6 pt-28 pb-12 md:px-10 lg:pt-32 lg:pb-20"
    >
      <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_1fr] lg:gap-8">
        <div>
          <div className="mb-8 flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="eyebrow">Data Science · Melbourne</span>
            {person.available && (
              <span className="flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-ember" />
                <span className="eyebrow text-ember!">Open to work</span>
              </span>
            )}
          </div>
          <h1
            aria-label={person.name}
            className="font-display text-[clamp(3.1rem,15.3vw,6.8rem)] leading-[.98] font-light tracking-[-.035em] lg:text-[clamp(5.3rem,8.45vw,6.8rem)]"
          >
            {person.nameLines.map((line, i) => (
              <LineReveal key={line} delay={0.08 + i * 0.09}>
                {line}
              </LineReveal>
            ))}
          </h1>
          <LineReveal
            delay={0.22}
            className="mt-5 font-display text-[clamp(1.55rem,2.6vw,2.1rem)] font-light text-ember italic"
          >
            {person.tagline}
          </LineReveal>
          <p className="mt-7 max-w-[27rem] text-[.98rem] leading-[1.7] text-muted">{heroIntro}</p>
          <div className="mt-8 flex min-h-12 flex-wrap items-center gap-x-6 gap-y-4 sm:gap-x-10 max-sm:[&_a]:text-[.8rem]">
            <a
              href="#work"
              className="link-line link-line-on text-ink transition-colors hover:text-ember before:absolute before:inset-x-0 before:-inset-y-3 font-mono text-[.815rem] font-medium tracking-[.18em] uppercase"
            >
              View work <span aria-hidden className="text-base leading-none">↓</span>
            </a>
            <div className="flex gap-4 sm:gap-6">
              <a href={links.github} target="_blank" rel="noreferrer" className="link-line text-sm">
                GitHub ↗
              </a>
              <a href={links.linkedin} target="_blank" rel="noreferrer" className="link-line text-sm">
                LinkedIn ↗
              </a>
            </div>
          </div>
        </div>
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={reduced ? { duration: 0 } : { duration: 0.85, ease: EASE }}
        >
          <Footprint />
        </motion.div>
      </div>
    </section>
  )
}
