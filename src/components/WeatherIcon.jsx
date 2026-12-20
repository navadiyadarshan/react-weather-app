const CLOUD = 'M18 50a12 12 0 0 1-1-24 16 16 0 0 1 30-3 13.5 13.5 0 0 1 1 27z'
const MOON = 'M40 8a20 20 0 1 0 16 30A17 17 0 0 1 40 8z'

const Sun = () => (
  <g className="wi-sun">
    <circle cx="32" cy="32" r="13" />
    {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
      <rect key={a} x="30" y="6" width="4" height="8" rx="2" transform={`rotate(${a} 32 32)`} />
    ))}
  </g>
)

const Cloud = ({ dark }) => <path className={dark ? 'wi-cloud wi-cloud-dark' : 'wi-cloud'} d={CLOUD} />

const Raised = ({ children }) => <g transform="translate(0 -8)">{children}</g>

// Keys are the first two characters of an OpenWeather icon code; the third is d (day) or n (night).
const DRAW = {
  '01': (night) => (night ? <path className="wi-moon" d={MOON} /> : <Sun />),
  '02': (night) => (
    <>
      <g transform="translate(20 -4) scale(.7)">{night ? <path className="wi-moon" d={MOON} /> : <Sun />}</g>
      <g transform="translate(0 4)"><Cloud /></g>
    </>
  ),
  '03': () => <Cloud />,
  '04': () => <Cloud dark />,
  '09': () => <><Raised><Cloud dark /></Raised><path className="wi-rain" d="M20 48l-3 9M33 48l-3 9M46 48l-3 9" /></>,
  '10': () => <><Raised><Cloud /></Raised><path className="wi-rain" d="M20 48l-3 9M33 48l-3 9M46 48l-3 9" /></>,
  '11': () => <><Raised><Cloud dark /></Raised><path className="wi-sun" d="M34 34l-11 15h8l-3 12 12-16h-8z" /></>,
  '13': () => (
    <>
      <Raised><Cloud /></Raised>
      <g className="wi-snow"><circle cx="19" cy="50" r="3" /><circle cx="32" cy="55" r="3" /><circle cx="45" cy="50" r="3" /></g>
    </>
  ),
  50: () => <path className="wi-mist" d="M12 20h34M18 30h36M10 40h36M20 50h28" />,
}

function WeatherIcon({ code = '03d', size = 48 }) {
  const draw = DRAW[code.slice(0, 2)] ?? DRAW['03']
  return (
    <svg className="wi" width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      {draw(code.endsWith('n'))}
    </svg>
  )
}

export default WeatherIcon
