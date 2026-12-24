# Dennis Jojo Kuriakose · Portfolio

React, Vite, Tailwind CSS, Framer Motion and Lenis. The portfolio includes a Melbourne on Foot case study, a printable résumé and Markdown notes. The fonts are served locally.

## Preview

```sh
npm ci
npm run dev
```

Set `VITE_DASHBOARD_URL=http://127.0.0.1:8501` in an ignored `.env.development.local` file to connect the development site to the local Streamlit server. Without an override the site links to Streamlit Community Cloud. Use `npm run build` and `npm run preview` to check production links.

## Writing a note

1. Write privately outside this repository. For a local preview, copy `notes/template.md.example` to `notes/my-first-note.md`. Use a short filename with hyphens. Renaming it later changes the link.
2. Add your title, a date in `YYYY-MM-DD` format and the text. Keep the title in quotes and leave a blank line between paragraphs.
3. Run `npm run dev` and open `/notes.html`. The newest note comes first. The date controls ordering only. Future dates do not delay publication.
4. When ready, commit the finished Markdown file to `main` and push. GitHub Pages rebuilds the list, reading pages and Next note links automatically. You can also create the file directly on GitHub once this version is deployed.

Only Markdown files directly in `notes/` are published. The production menu hides Notes until the first entry. Files under `notes/examples/` are local examples shown by the dev server only when there are no real notes. Git ignores those examples and the top-level `drafts/` folder. Never commit anything private. The Notes pages request `noindex`, but anyone with the link can still read them.

## Updating the work

- Edit project details, contact links, résumé experience and skills in `src/content.js`. The featured project comes first. Personal projects are omitted from the résumé.
- The chart in `src/components/Footprint.jsx` uses five 90-day profiles with contours interpolated between weekday averages. Regenerate the data with `python tools/profiles.py` using pandas and PyArrow with the Melbourne on Foot repo beside this one. Update the caption date when changing snapshots.
- `src/case-study.jsx` presents a dated December 2026 analysis. The figures in the case study, the feature and the résumé refer to that fixed release. The visual preview lives in `src/assets/work/melbourne-on-foot.png`.
- To refresh the downloadable PDF, print the production preview of `resume.html` to A4 with headers and footers disabled. Replace `public/Dennis-Jojo-Kuriakose-Resume.pdf`, then rebuild.
- `vite.config.js` registers the pages. The existing GitHub Pages workflow deploys pushes to main and uses the domain in `public/CNAME`.
