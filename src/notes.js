const published = import.meta.glob('../notes/*.md', { eager: true, import: 'default' })
const examples = import.meta.env.DEV
  ? import.meta.glob('../notes/examples/*.md', { eager: true, import: 'default' })
  : {}

export const notes = Object.values(Object.keys(published).length ? published : examples)
  .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug))

export const noteUrl = (note) => './note.html?slug=' + encodeURIComponent(note.slug)

export function noteDate(note, full = false) {
  return new Date(note.date).toLocaleDateString('en-AU', {
    timeZone: 'UTC', day: full ? 'numeric' : undefined, month: full ? 'long' : 'short', year: 'numeric',
  })
}
