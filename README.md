# Dennis Jojo Kuriakose · Portfolio

React, Vite, Tailwind CSS, Framer Motion and Lenis. The three entry points are the portfolio, a Melbourne on Foot case study and a printable résumé. The fonts are served locally.

## Preview

```sh
npm ci
npm run dev
```

Set `VITE_DASHBOARD_URL=http://127.0.0.1:8501` in an ignored `.env.development.local` file to connect the development site to the local Streamlit server. Without an override the site links to Streamlit Community Cloud. Use `npm run build` and `npm run preview` to check production links.

## Updating the work

- Edit project details, contact links, résumé experience and skills in `src/content.js`. The featured project comes first. Personal projects are omitted from the résumé.
- The chart in `src/components/Footprint.jsx` uses five 90-day profiles with contours interpolated between weekday averages. Regenerate the data with `python tools/profiles.py` using pandas and PyArrow with the Melbourne on Foot repo beside this one. Update the caption date when changing snapshots.
- `src/case-study.jsx` presents a dated December 2026 analysis. The figures in the case study, the feature and the résumé refer to that fixed release. The visual preview lives in `src/assets/work/melbourne-on-foot.png`.
- To refresh the downloadable PDF, print the production preview of `resume.html` to A4 with headers and footers disabled. Replace `public/Dennis-Jojo-Kuriakose-Resume.pdf`, then rebuild.
- `vite.config.js` registers the three pages. The existing GitHub Pages workflow deploys pushes to main and uses the domain in `public/CNAME`.
