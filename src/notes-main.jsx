import { createRoot } from 'react-dom/client'
import ReadingPage from './components/ReadingPage'
import Tram from './components/Tram'
import { notes, noteDate, noteUrl } from './notes'
import './index.css'

function Notes() {
  return (
    <ReadingPage backHref="./" backLabel="Portfolio">
      <main>
        <header className="flex items-center justify-between gap-2 py-10 md:py-12">
          <div>
            <h1 className="font-display text-[clamp(3.4rem,9vw,6.5rem)] leading-none font-light tracking-[-.045em]">
              Notes
            </h1>
            <p className="mt-2 font-display text-[clamp(1rem,2vw,1.6rem)] font-light text-ember italic">
              From Melbourne, mostly.
            </p>
          </div>
          <div className="w-[38%] max-w-60"><Tram /></div>
        </header>
        <ul className="divide-y divide-line border-y border-line">
          {notes.map(note => (
            <li key={note.slug}>
              <a
                href={noteUrl(note)}
                className="group grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 py-5 transition-colors hover:text-ember focus-visible:text-ember sm:grid-cols-[1fr_auto_auto] sm:py-6 lg:gap-x-7"
              >
                <h2 className="font-display text-[clamp(1.38rem,2.4vw,2rem)] leading-tight font-light tracking-[-.025em] text-balance [overflow-wrap:anywhere]">
                  {note.title}
                </h2>
                <time dateTime={note.date} className="font-mono text-[.68rem] tracking-[.1em] whitespace-nowrap text-muted uppercase">
                  {noteDate(note)}
                </time>
                <span aria-hidden className="col-start-2 row-span-2 row-start-1 text-lg transition-transform motion-safe:group-hover:translate-x-1 sm:col-start-3 sm:row-span-1">
                  →
                </span>
              </a>
            </li>
          ))}
        </ul>
        {!notes.length && <p className="py-8 text-muted">No notes published yet.</p>}
      </main>
    </ReadingPage>
  )
}

createRoot(document.getElementById('root')).render(<Notes />)
