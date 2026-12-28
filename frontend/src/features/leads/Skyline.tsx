export function Skyline() {
  return (
    <svg
      aria-hidden="true"
      className="skyline"
      viewBox="0 0 260 190"
      fill="none"
      stroke="currentColor"
      strokeWidth=".85"
    >
      <circle
        cx="186"
        cy="76"
        r="49"
        fill="currentColor"
        opacity=".18"
        stroke="none"
      />
      <path
        d="M0 107L38 86 72 98 125 77 260 109M0 115L38 97 79 112M163 102L230 76 260 90"
        opacity=".5"
      />
      {[
        [4, 76, 35, 23],
        [165, 66, 31, 19],
        [67, 18, 53, 35],
        [124, 99, 45, 29],
        [204, 118, 40, 25],
        [18, 124, 53, 31],
      ].map(([x, y, w, d], i) => (
        <g key={x} transform={'translate(' + x + ' ' + y + ')'}>
          <path
            d={'M0 185V17L' + w + ' 0l' + d + ' 12V185Z'}
            fill="var(--rail)"
          />
          <path
            d={'M' + w + ' 0V185h' + d + 'V12Z'}
            fill="currentColor"
            opacity=".12"
          />
          {Array.from({ length: 16 }, (_, i) => (
            <path
              key={i}
              d={'M0 ' + (22 + i * 10) + 'l' + w + ' -17 ' + d + ' 12'}
            />
          ))}
          {Array.from({ length: i === 2 ? 9 : 5 }, (_, j) => {
            const r = (j + 1) / (i === 2 ? 10 : 6)
            return (
              <path key={j} d={'M' + w * r + ' ' + 17 * (1 - r) + 'V180'} />
            )
          })}
        </g>
      ))}
    </svg>
  )
}
