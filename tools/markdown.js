import MarkdownIt from 'markdown-it'
import { parse } from 'yaml'

const markdown = new MarkdownIt({ html: false })

// Render only at build time. Neither parser ships to readers.
export function parseNote(source, slug) {
  const match = source.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n')
    .match(/^---[ \t]*\n([\s\S]*?)\n---[ \t]*\n([\s\S]*)$/)
  if (!match) throw new Error('Start the note with a title and date between two --- lines.')
  const { title, date, draft } = parse(match[1]) ?? {}
  if (draft) throw new Error('Keep drafts outside notes/. Files in notes/ are public.')
  if (typeof title !== 'string' || !title.trim()) throw new Error('Add a title.')
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(Date.parse(date)) ||
      new Date(date).toISOString().slice(0, 10) !== date) {
    throw new Error('Use a calendar date in YYYY-MM-DD format.')
  }
  if (!match[2].trim()) throw new Error('Write the body below the closing --- line.')
  return { slug, title: title.trim(), date, html: markdown.render(match[2]) }
}

export default function markdownNotes() {
  return {
    name: 'markdown-notes',
    enforce: 'pre',
    transform(source, id) {
      if (!id.endsWith('.md')) return
      const slug = id.split('/').pop().slice(0, -3)
      return { code: 'export default ' + JSON.stringify(parseNote(source, slug)), map: null }
    },
  }
}
