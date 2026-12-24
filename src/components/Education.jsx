import { content } from '../content'
import Reveal from './Reveal'

export default function Education() {
  return (
    // Keep the former section anchor working for bookmarked links.
    <div id="background" className="mt-12 grid scroll-mt-28 gap-10 md:mt-16 md:grid-cols-[1.5fr_1fr] md:gap-12 lg:gap-20">
      <Reveal>
        <h3 className="eyebrow border-b border-line pb-4">Education</h3>
        <ul className="divide-y divide-line">
          {content.education.map((ed) => (
            <li key={ed.degree} className="py-5 last:pb-0">
              <div className="flex items-baseline justify-between gap-4">
                <h4 className="font-display text-[clamp(1.3rem,2vw,1.65rem)] leading-tight font-light text-balance">
                  {ed.degree}
                </h4>
                <span className="shrink-0 font-mono text-[0.7rem] text-muted">{ed.period}</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {ed.school} · <span className="whitespace-nowrap">{ed.place}</span>
              </p>
              {ed.note && <p className="mt-1 text-[0.82rem] text-muted">{ed.note}</p>}
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal delay={0.08}>
        <h3 className="eyebrow border-b border-line pb-4">Courses &amp; certifications</h3>
        <ul className="divide-y divide-line">
          {content.certifications.map((course) => (
            <li key={course.name} className="flex items-baseline justify-between gap-4 py-3 last:pb-0">
              <div>
                <p className="text-[0.9rem] leading-snug text-balance">{course.name}</p>
                <p className="mt-0.5 text-[0.8rem] text-muted">{course.org}</p>
              </div>
              <span className="shrink-0 font-mono text-[0.7rem] text-muted">{course.year}</span>
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  )
}
