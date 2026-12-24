import { useEffect } from 'react'
import Lenis from 'lenis'
import useReducedMotion from './useReducedMotion'
import useTheme from './useTheme'
import ScrollProgress from './components/ScrollProgress'
import GlowTrail from './components/GlowTrail'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import About from './components/About'
import Works from './components/Works'
import Contact from './components/Contact'

export default function App() {
  const [theme, toggleTheme] = useTheme()
  const reduced = useReducedMotion()

  useEffect(() => {
    // Links from other pages can arrive before React has mounted the target.
    const section = document.getElementById(window.location.hash.slice(1))
    if (!section) return
    // Wait for the display fonts so line wrapping above the section is settled.
    const jump = requestAnimationFrame(async () => {
      await document.fonts.ready
      if (window.location.hash === '#' + section.id) section.scrollIntoView()
    })
    return () => cancelAnimationFrame(jump)
  }, [])

  useEffect(() => {
    if (reduced) return
    const lenis = new Lenis({
      autoRaf: true,
      duration: 1.1,
      anchors: true, // use the same CSS scroll margin as direct links
    })
    return () => lenis.destroy()
  }, [reduced])

  return (
    <>
      <a
        href="#main"
        className="fixed left-4 top-4 z-[100] -translate-y-20 bg-ink px-4 py-2 font-mono text-[0.7rem] tracking-[0.2em] uppercase text-paper transition-transform focus-visible:translate-y-0"
      >
        Skip to content
      </a>
      <ScrollProgress />
      <GlowTrail theme={theme} />
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main id="main">
        <Hero />
        <Marquee />
        <Works />
        <About />
        <Contact />
      </main>
      {/* print-stock texture over everything, barely there */}
      <div aria-hidden className="grain pointer-events-none fixed inset-0 z-[90] opacity-25 mix-blend-soft-light" />
    </>
  )
}
