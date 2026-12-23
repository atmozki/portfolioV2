import { useState } from 'react'
import profiles from '../assets/profiles.json'

// Seven observed weekday profiles. Interpolate the fine contours between them
// for a perspective view, but label only the measured weekday averages.
const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const steps = 9
function ridge(counts, i, scale) {
  const day = Math.floor(i / steps)
  const t = (i % steps) / steps
  const shift = 100 - i * 1.48
  const baseline = 149 + i * 3.84
  const y = counts[day].map((v, h) => baseline - (v * (1 - t) + counts[Math.min(day + 1, 6)][h] * t) * scale)
  const x = (h) => shift + h * 17.5
  const d = y.reduce((line, n, h) => {
    if (!h) return 'M' + x(0) + ',' + n
    const slope = (k) => ((y[k + 1] ?? y[k]) - (y[k - 1] ?? y[k])) / 6
    return (
      line +
      ' C' +
      x(h - 2 / 3) +
      ' ' +
      (y[h - 1] + slope(h - 1)) +
      ' ' +
      x(h - 1 / 3) +
      ' ' +
      (n - slope(h)) +
      ' ' +
      x(h) +
      ' ' +
      n
    )
  }, '')
  const weekend = i >= steps * 5
  const major = i % steps === 0
  return (
    <g key={i}>
      <path d={d + ' L' + x(23) + ' ' + (baseline + 1) + ' H' + x(0) + 'Z'} fill="var(--color-paper)" />
      <path
        d={d}
        stroke={weekend ? 'var(--color-ember)' : 'currentColor'}
        strokeOpacity={major ? 1 : 0.67}
        strokeWidth={major ? 1.65 : 0.92}
        fill="none"
      />
      {major && (
        <text
          x={x(23) + 10}
          y={y[23] + 3}
          fontSize="11"
          className="font-mono uppercase"
          fill={weekend ? 'var(--color-ember)' : 'var(--color-muted)'}
        >
          {days[day]}
        </text>
      )}
    </g>
  )
}

export default function Footprint() {
  const [index, setIndex] = useState(0)
  const { name, counts } = profiles[index]
  const peak = Math.max(...counts.flat())
  const peakIndex = counts.flat().indexOf(peak)
  const change = (step) => setIndex((i) => (i + step + profiles.length) % profiles.length)
  return (
    <figure className="w-full max-w-[32rem] place-self-center">
      <svg
        viewBox="0 0 540 401"
        className="block w-full"
        role="img"
        aria-label={
          name +
          ' average hourly crossings by weekday. Peak ' +
          peak +
          ' at ' +
          (peakIndex % 24) +
          ':00 on ' +
          days[Math.floor(peakIndex / 24)]
        }
      >
        <g key={index} className="ridge">
          {Array.from({ length: 6 * steps + 1 }, (_, i) => ridge(counts, i, 135 / peak))}
        </g>
        {[0, 6, 12, 18, 23].map((hour) => (
          <g key={hour} transform={'translate(' + (20 + hour * 17.5) + ',370)'}>
            <path d="M0 0v5" stroke="var(--color-muted)" />
            <text y="21" textAnchor="middle" fontSize="11" fill="var(--color-muted)" className="font-mono">
              {String(hour).padStart(2, '0')}:00
            </text>
          </g>
        ))}
      </svg>
      <figcaption className="mt-5 flex items-center justify-between gap-2 border-t border-line pt-4">
        <div aria-live="polite">
          <p className="font-mono text-[.62rem] tracking-[.15em] text-ember uppercase">
            Fig. 0{index + 1} / Melbourne on Foot
          </p>
          <p className="mt-1 font-display text-[1.24rem] font-light">{name}</p>
          <p className="mt-1 text-xs text-muted">Average crossings per hour · 90 days to 20 Dec 2026</p>
        </div>
        <div className="flex shrink-0">
          {[-1, 1].map((step) => (
            <button
              key={step}
              className="grid size-10 cursor-pointer place-items-center rounded-full border border-line transition hover:border-ember hover:text-ember first:mr-1.5"
              onClick={() => change(step)}
              aria-label={step === 1 ? 'Next location' : 'Previous location'}
            >
              <svg
                width="19"
                height="19"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.3"
                aria-hidden
              >
                <path
                  d="M3 10H17M11 4L17 10 11 16"
                  transform={step === -1 ? 'rotate(180 10 10)' : undefined}
                />
              </svg>
            </button>
          ))}
        </div>
      </figcaption>
    </figure>
  )
}
