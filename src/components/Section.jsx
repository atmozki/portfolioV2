import Reveal, { RuleReveal } from './Reveal'

/* Section shell: mono index + label row above the content. */
export default function Section({ id, index, title, children, className = '' }) {
  return (
    <section id={id} className={`mx-auto w-full max-w-6xl px-6 py-16 md:px-10 md:py-20 ${className}`}>
      <Reveal>
        <div className="mb-4 flex items-baseline justify-between">
          <span className="eyebrow">{index} · {title}</span>
        </div>
      </Reveal>
      <RuleReveal className="mb-9 md:mb-12" />
      {children}
    </section>
  )
}
