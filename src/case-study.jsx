import { createRoot } from 'react-dom/client'
import { content } from './content'
import ProjectLinks from './components/ProjectLinks'
import './index.css'

// Dated snapshot from the 20 December 2026 export. These are WAPE percentages.
const weeks = [
  ['28 Nov', 15.21, 17.94],
  ['05 Dec', 16.49, 19.87],
  ['12 Dec', 15.03, 17.22],
  ['19 Dec', 12.39, 15.66],
]
function Results() {
  return (
    <figure className="my-10 border-y border-line py-8">
      <figcaption className="mb-7 flex flex-wrap justify-between gap-3 text-sm">
        <span>Hourly forecast error · 22 Nov to 19 Dec 2026</span>
        <div className="flex gap-4 font-mono text-xs">
          <span className="text-ember">■ LightGBM</span>
          <span className="text-muted">■ Previous week</span>
        </div>
      </figcaption>
      {weeks.map(([date, model, baseline]) => (
        <div
          key={date}
          className="my-4 grid grid-cols-[3.6rem_1fr] items-center gap-2 font-mono text-xs md:grid-cols-[5rem_1fr]"
        >
          <div>{date}</div>
          <div className="space-y-1.5 pr-10">
            {[model, baseline].map((value, i) => (
              <div key={i} className="flex items-center gap-2">
                <span
                  className={'h-3 ' + (i ? 'bg-muted/60' : 'bg-ember')}
                  style={{ width: value * 5 + '%' }}
                />
                <span className="whitespace-nowrap">
                  <span className="sr-only">{i ? 'Previous week' : 'LightGBM'} </span>
                  {value.toFixed(1)}%
                </span>
              </div>
            ))}
          </div>
        </div>
      ))}
      <p className="mt-6 text-sm text-muted">
        Lower is better. Both methods used the same 55,508 sensor-hours.
      </p>
    </figure>
  )
}
function Chapter({ number, title, children }) {
  return (
    <section className="my-16 grid gap-5 border-t border-line pt-7 md:my-24 md:grid-cols-[1fr_3fr] md:gap-12">
      <p className="eyebrow pt-3">{number}</p>
      <div>
        <h2 className="mb-6 font-display text-[clamp(2rem,3.5vw,3rem)] leading-[1.1] font-light tracking-[-.035em]">
          {title}
        </h2>
        <div className="space-y-5 text-base leading-[1.8] text-muted md:text-[1.05rem] [&_strong]:font-medium [&_strong]:text-ink">
          {children}
        </div>
      </div>
    </section>
  )
}
function CaseStudy() {
  const project = content.works[0]
  return (
    <main className="mx-auto max-w-5xl px-6 pb-16 md:px-12">
      <nav className="mb-14 flex flex-wrap items-center justify-between gap-4 border-b border-line py-6 md:mb-24">
        <a href="./#work" className="link-line text-sm">
          ← Selected work
        </a>
        <span className="eyebrow">{content.person.name}</span>
      </nav>
      <header>
        <p className="eyebrow text-ember!">Case study · December 2026</p>
        <h1 className="mt-6 mb-8 font-display text-[clamp(3.6rem,9vw,6.5rem)] leading-[.98] font-light tracking-[-.045em]">
          Melbourne <em className="whitespace-nowrap text-ember">on Foot</em>
        </h1>
        <p className="mb-5 max-w-[42rem] text-lg leading-relaxed text-muted md:text-xl">
          Could a model forecast pedestrian traffic in Melbourne’s CBD more accurately than simply
          repeating the count from the same hour a week earlier?
        </p>
        <p className="mb-6 text-sm leading-relaxed text-muted">
          The results and screenshot below are a December 2026 snapshot. The live dashboard updates weekly.
        </p>
        <ProjectLinks study />
      </header>
      <div className="mt-12 mb-10 grid grid-cols-3 gap-3 border-y border-line py-7 sm:gap-5">
        {[
          ['99', 'Locations in the 20–26 Dec forecast'],
          ['7 days', 'Hourly forecast window'],
          ['16.3%', 'Lower error in the backtest'],
        ].map(([n, label]) => (
          <div key={n}>
            <p className="font-display text-2xl font-light text-ember sm:text-4xl">{n}</p>
            <p className="mt-1 text-xs text-muted sm:text-sm">{label}</p>
          </div>
        ))}
      </div>
      <a href={project.href} target="_blank" rel="noreferrer">
        <img
          className="project-screenshot w-full"
          alt="Open the pedestrian dashboard. Southbank Promenade led recorded traffic in the December snapshot."
          src={project.img}
        />
      </a>
      <Chapter number="01 / Data" title="A missing Sunday changed the story.">
        <p>
          The December 2026 extract had no readings for 13 December. Adding up the week ending 19 December suggested traffic
          had dropped 3.7%. That comparison put six days of readings up against seven.
        </p>
        <p>
          I matched each sensor to the same weekday the week before and required 24 reported hours on both
          days. Across 216 matched pairs from Monday to Friday, counts rose <strong>2.1%</strong>. That tells
          us about those matched days. The full week remains uncertain.
        </p>
        <p>
          I used Python to fetch the City of Melbourne’s data, DuckDB to store it and dbt to check for
          duplicates, missing sensor references and invalid readings. The dashboard shows the comparison
          window so a reader can judge the evidence.
        </p>
      </Chapter>
      <Chapter number="02 / Forecast" title="How well did the model perform?">
        <p>
          I trained LightGBM on the same hour one, two, three and four weeks earlier, alongside calendar
          features and Victorian public holidays. Every input is available at the start of the seven-day
          forecast window.
        </p>
        <p>
          I tested four consecutive weeks ending on 19 December 2026. For each week, I trained on earlier
          dates and compared predictions with the counts that followed. The model beat the baseline in all four tests.
        </p>
        <Results />
        <p>
          Across the four weeks, weighted absolute percentage error fell from <strong>17.8% to 14.9%</strong>,
          a 16.3% relative reduction. I calculated it by dividing the total absolute error by total observed
          crossings. Busier sites therefore carry more weight.
        </p>
      </Chapter>
      <Chapter number="03 / Monitoring" title="How did the published forecasts hold up?">
        <p>
          I recovered forecasts from the weekly GitHub Actions runs and kept only complete days predicted
          before midnight in Melbourne. For each location, I compared the recorded daily total with the sum
          of the model’s hourly estimates.
        </p>
        <p>
          From 3 July to 18 December 2026, there were <strong>4,195 comparable sensor-days</strong> across 65
          locations. Daily error was 10.7% for the model and 13.1% for the previous-week baseline. Daily aggregation
          can cancel out hourly mistakes, so this is a separate check.
        </p>
        <p>
          The sensors count crossings. A person passing twice can appear twice. Unexpected events and weather
          can also move crowds in ways the model cannot anticipate.
        </p>
        <ProjectLinks study />
      </Chapter>
      <footer className="flex flex-wrap justify-between gap-5 border-t border-line pt-6 text-sm">
        <a className="link-line" href="./#work">
          ← All work
        </a>
        <a
          className="link-line text-muted"
          href="https://data.melbourne.vic.gov.au/explore/dataset/pedestrian-counting-system-monthly-counts-per-hour/information/"
          target="_blank"
          rel="noreferrer"
        >
          City of Melbourne · Pedestrian Counting System · CC BY 4.0 ↗
        </a>
      </footer>
    </main>
  )
}
createRoot(document.getElementById('root')).render(<CaseStudy />)
