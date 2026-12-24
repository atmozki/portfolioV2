// A small Melbourne street sketch for the notes page.
export default function Tram() {
  return (
    <svg aria-hidden="true" viewBox="0 0 340 260" fill="none" stroke="currentColor"
      strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.45"
      className="w-full text-ember">
      <defs>
        <pattern id="shading" width="3.6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(27)">
          <path d="M1 0v6" strokeWidth="1.25" />
        </pattern>
      </defs>
      {/* Wires, pole and rails */}
      <g strokeWidth="1">
        <path d="M11 78Q158 49 276 7M88 16Q236 62 329 68M156 42l10-4 10 1M66 70L6 51M239 50l71-28" />
        <path d="M13 176Q152 208 263 253M44 181Q135 202 233 243M26 166Q192 190 326 230M188 196q57 10 124 33" />
        <path d="M4 187l27 4m-12-6 44 9m-5 5 44 7m-11 4 44 7m100-8 43 6m-16-7 40 7m-8-11 30 3" />
      </g>
      <path d="M116 85l51-46m-57 46 54-46m-7-1 17 2M99 82l36-4" strokeWidth="2.2" />
      {/* Running gear and shadows */}
      <path d="M48 162v13l112 36 12-13 55 8 33-9 8-16z" fill="currentColor" />
      <path d="M37 176l133 44 101-14-57-12-99-15z" fill="url(#shading)" stroke="none" />
      <path d="M67 174q3 22 11 5m46 14q2 25 14 4m6 2q5 19 10 0" strokeWidth="5" />
      {/* Timber sides and roof */}
      <g fill="var(--color-paper)">
        <path d="M47 105l128-24 90 3 3 107-97 9-124-32z" />
        <path d="M42 106q2-8 15-11L174 65q40-10 87 5 11 4 11 13l-99 2z" />
        <path d="M46 110l128-21v106L47 164z" fill="url(#shading)" />
        <path d="M43 106l130-23 99-1v5l-99 2-129 21z" />
        <path d="M47 135l126 6v5l-126-8zm1 25 124 26v5L48 164z" />
        <path d="M89 104l29-4v76l-29-7z" />
        <path d="M93 109l8-1v55l-8-1zm12-1 9-1v59l-9-2zM93 138h8m4 1h9m-26 34 31 8" />
        {[51, 59, 68, 78, 122, 137, 153].map(x => {
          const y = 121 - x * .15
          const width = x * .072 + 2
          return <path key={x} d={`M${x} ${y}l${width} -1V${130 + x * .043}h-${width}z`} />
        })}
        <path d="M49 122l38-3m34-4 47-4M46 111v53m126-73v102M61 95l112-26" />
      </g>
      {/* Destination board and cab */}
      <path d="M166 84q0-12 9-13 39-6 83 0 7 1 7 13l-3 111q-40 10-94 1z" fill="var(--color-paper)" />
      <path d="M170 77q41-8 91-1v16l-91 1z" fill="currentColor" />
      <g stroke="none" fill="var(--color-paper)" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
        <text x="205" y="87" fontSize="9" letterSpacing=".5">CITY CIRCLE</text>
        <text x="250" y="88" fontSize="14">35</text>
      </g>
      <path d="M238 75v16" stroke="var(--color-paper)" />
      <path d="M172 98l16-1v39l-16-2zm21-1h43v39h-43zm48 0 18 1-1 36-17 1zM172 114h16m5-1h43m5 0h18" />
      <path d="M195 133l10-11m-9 5 6-7m20 15 11-12m-9 7 8-10m-59 5 7-7m62 12 7-9" strokeWidth=".9" />
      <path d="M166 139q49 5 98-1m-98 5q47 5 97-1m-95 38q43 8 95-1m-95 4q47 8 94-1" />
      <path d="M167 147q47 5 96-1l-1 29q-42 8-94 1z" fill="url(#shading)" />
      <circle cx="215" cy="165" r="11" fill="var(--color-paper)" strokeWidth="2.4" />
      <circle cx="215" cy="165" r="7" />
      <path d="M211 165q0-4 4-4m-41-11v15m82-16v15" strokeWidth="2" />
      <path d="M164 188q47 10 101-1l-1 9q-51 12-99 2z" fill="currentColor" />
      <path d="M179 202l-5 10q38 10 81-1l-4-10m-73 6q43 9 75-1" strokeWidth="2.5" />
    </svg>
  )
}
