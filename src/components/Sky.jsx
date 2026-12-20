const CLOUD = 'M78 200a62 62 0 0 1-6-124 84 84 0 0 1 158-22 68 68 0 0 1 98 48 50 50 0 0 1-4 98z'

// Flat, curvy scenery behind the blue panels.
const STARS = [[5, 26, 3], [18, 20, 2], [44, 47, 2], [56, 56, 3], [64, 42, 2], [77, 22, 3], [87, 38, 2], [94, 27, 3]]

function Sky({ sun = false, stars = false }) {
  return (
    <div className="sky" aria-hidden="true">
      {stars && STARS.map(([x, y, size]) => (
        <i key={x} className="sky-star" style={{ left: `${x}%`, top: `${y}%`, width: size * 2, height: size * 2 }} />
      ))}
      <svg className="sky-left" viewBox="0 0 390 210"><path d={CLOUD} /></svg>
      <svg className="sky-right" viewBox="0 -70 390 280">
        {sun && <circle className="sky-sun" cx="265" cy="20" r="80" />}
        <path d={CLOUD} />
      </svg>
      <svg className="sky-waves" viewBox="0 0 1440 260" preserveAspectRatio="none">
        <path d="M0 120C180 40 330 40 520 110S880 200 1080 120 1330 40 1440 90V260H0Z" />
        <path className="sky-front" d="M0 190C200 120 380 230 620 190S1080 110 1440 170V260H0Z" />
      </svg>
    </div>
  )
}

export default Sky
