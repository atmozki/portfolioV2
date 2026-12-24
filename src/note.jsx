import { createRoot } from 'react-dom/client'
import { content } from './content'
import { notes, noteDate, noteUrl } from './notes'
import ReadingPage from './components/ReadingPage'
import './index.css'

function Note({ note, next }) {
  return (
    <ReadingPage backHref="./notes.html" backLabel="Notes" progress>
      <main className="mx-auto max-w-[40rem] pt-14 sm:pt-20">
        <article>
          <time dateTime={note.date} className="eyebrow text-ember!">{noteDate(note, true)}</time>
          <h1 className="mt-4 mb-10 font-display text-[clamp(2.6rem,6vw,4.5rem)] leading-[1.04] font-light tracking-[-.04em] text-balance [overflow-wrap:anywhere]">
            {note.title}
          </h1>
          {/* The build renders Markdown with raw HTML disabled. */}
          <div className="note-body space-y-5 font-display text-[1.18rem] leading-[1.65] font-light sm:text-[1.3rem]"
            dangerouslySetInnerHTML={{ __html: note.html }}
          />
        </article>
        <footer className="mt-14 border-t border-line pt-6">
          {next ? (
            <a className="block transition-colors hover:text-ember" href={noteUrl(next)}>
              <span className="eyebrow">Next note</span>
              <span className="mt-2 flex items-center justify-between gap-4 font-display text-2xl font-light">
                {next.title} <span aria-hidden>→</span>
              </span>
            </a>
          ) : (
            <a href="./notes.html" className="link-line text-sm hover:text-ember">← Back to notes</a>
          )}
        </footer>
      </main>
    </ReadingPage>
  )
}

const slug = new URLSearchParams(window.location.search).get('slug')
const index = notes.findIndex(note => note.slug === slug)
if (index < 0) {
  window.location.replace('./notes.html')
} else {
  document.title = notes[index].title + ' · ' + content.person.name
  createRoot(document.getElementById('root')).render(<Note note={notes[index]} next={notes[index + 1]} />)
}
