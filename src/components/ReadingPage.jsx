import { content } from '../content'
import useTheme from '../useTheme'
import GlowTrail from './GlowTrail'
import ScrollProgress from './ScrollProgress'

export default function ReadingPage({ backHref, backLabel, intensity = 0.5, progress = false, children }) {
  const [theme, toggleTheme] = useTheme()
  return (
    <div className="mx-auto max-w-5xl px-6 pb-16 md:px-12">
      {progress && <ScrollProgress />}
      <GlowTrail theme={theme} intensity={intensity} />
      <nav className="grid grid-cols-2 items-center border-b border-line py-4 sm:grid-cols-[1fr_auto_1fr]">
        <a href={backHref} className="link-line justify-self-start py-2 text-sm transition-colors hover:text-ember">
          ← {backLabel}
        </a>
        <a href="./" className="eyebrow hidden py-2 sm:block">{content.person.name}</a>
        <button onClick={toggleTheme} className="eyebrow link-line cursor-pointer justify-self-end py-2 transition-colors hover:text-ink">
          {theme === 'dark' ? 'Light' : 'Dark'}
        </button>
      </nav>
      {children}
      <div aria-hidden className="grain pointer-events-none fixed inset-0 opacity-25 mix-blend-soft-light" />
    </div>
  )
}
