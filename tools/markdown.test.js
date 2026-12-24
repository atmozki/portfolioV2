import { test } from 'node:test'
import assert from 'node:assert/strict'
import { parseNote } from './markdown.js'

const note = (date, text) => `---
title: "An evening: on foot"
date: ${date}
---

${text}`

test('preserves titles, dates and slugs and renders Markdown', () => {
  const source = note('2026-12-19', '*One* paragraph.\n\nAnother.').replaceAll('\n', '\r\n')
  assert.deepEqual(parseNote(source, 'evening'), {
    title: 'An evening: on foot', date: '2026-12-19', slug: 'evening',
    html: '<p><em>One</em> paragraph.</p>\n<p>Another.</p>\n',
  })
})

test('gives feedback on incomplete notes and impossible dates', () => {
  assert.throws(() => parseNote('Untitled'), /title and date/)
  assert.throws(() => parseNote(note('2026-02-29', 'A walk.')), /calendar date/)
  assert.throws(() => parseNote(note('2026-11-30', ' ')), /body/)
  assert.throws(() => parseNote(note('2026-11-30', 'Text').replace('title:', 'draft: true\ntitle:')), /drafts/)
})

test('treats inline HTML as text', () => {
  const { html } = parseNote(note('2026-12-19', '<span>plain text</span>'), 'example')
  assert.match(html, /&lt;span&gt;/)
})
