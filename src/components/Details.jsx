import Card from './Card.jsx'
import { formatDuration, formatTemp, formatWind, getTime, toUnit } from '../function/index.js'

const CLOUD = 'M18 50a12 12 0 0 1-1-24 16 16 0 0 1 30-3 13.5 13.5 0 0 1 1 27z'
const COMPASS = ['north', 'north-east', 'east', 'south-east', 'south', 'south-west', 'west', 'north-west']
const HILLS = [
  'M0 62C50 30 90 34 140 56S230 30 300 50V140H0Z',
  'M0 84C60 58 110 64 160 82S250 60 300 78V140H0Z',
  'M0 104C40 86 100 88 150 102S240 88 300 102V140H0Z',
  'M0 122C60 108 120 112 170 122S250 112 300 122V140H0Z',
]

const clamp = (n, low, high) => Math.min(high, Math.max(low, n))

function SunPath({ dt, sunrise, sunset, timezone }) {
  // Both are 0 where the sun stays up or stays down all day.
  if (!sunrise || !sunset) return <p>The sun doesn’t rise or set here today.</p>

  const progress = (dt - sunrise) / (sunset - sunrise)
  const isUp = progress >= 0 && progress <= 1
  const angle = Math.PI * (1 - clamp(progress, 0, 1))
  const note = isUp ? `Sets in ${formatDuration(sunset - dt)}`
    : progress < 0 ? `Rises in ${formatDuration(sunrise - dt)}` : 'The sun has set'

  return (
    <>
      <svg className="sun-path" viewBox="0 0 320 150" aria-hidden="true">
        <path className="sun-track" d="M24 130A136 108 0 0 1 296 130" />
        {progress > 0 && <path className="sun-done" d="M24 130A136 108 0 0 1 296 130" pathLength="1" strokeDasharray={`${clamp(progress, 0, 1)} 2`} />}
        <path className="sun-ground" d="M4 130H316" />
        {isUp && <circle className="sun-dot" cx={160 + 136 * Math.cos(angle)} cy={130 - 108 * Math.sin(angle)} r="15" />}
        <text x="160" y="92">{note}</text>
        <text className="sun-length" x="160" y="114">{formatDuration(sunset - sunrise)} of daylight</text>
      </svg>
      <dl className="sun-times">
        <div><dt>Sunrise</dt><dd>{getTime(sunrise, timezone)}</dd></div>
        <div><dt>Sunset</dt><dd>{getTime(sunset, timezone)}</dd></div>
      </dl>
    </>
  )
}

function Wind({ speed, deg }) {
  const hasDirection = Number.isFinite(deg)
  return (
    <>
      <svg className="compass" viewBox="0 0 160 160" aria-hidden="true">
        <circle cx="80" cy="80" r="62" />
        {Array.from({ length: 24 }, (_, i) => <path key={i} d="M80 18v7" transform={`rotate(${i * 15} 80 80)`} />)}
        {[['N', 80, 42], ['E', 121, 85], ['S', 80, 127], ['W', 39, 85]].map(([t, x, y]) => <text key={t} x={x} y={y}>{t}</text>)}
        {/* The API gives where the wind comes from, so the arrow points the other way. */}
        {hasDirection && <path className="compass-arrow" d="M80 46l13 26h-8v40H75V72h-8z" transform={`rotate(${deg + 180} 80 80)`} />}
      </svg>
      <p className="card-value">{formatWind(speed)}</p>
      <p>{hasDirection ? `From the ${COMPASS[Math.round(deg / 45) % 8]}` : 'No direction reported'}</p>
    </>
  )
}

function Humidity({ value }) {
  return (
    <>
      <div className="water" style={{ height: `${value}%` }} aria-hidden="true">
        <svg viewBox="0 0 400 24" preserveAspectRatio="none">
          <path d="M0 12C25 0 75 0 100 12S175 24 200 12 275 0 300 12 375 24 400 12V24H0Z" />
        </svg>
      </div>
      <p className="card-value">{value}%</p>
      <p>{value < 30 ? 'Dry air' : value > 60 ? 'Humid air' : 'Comfortable'}</p>
    </>
  )
}

function Feels({ temp, feels, unit }) {
  const gap = toUnit(feels, unit) - toUnit(temp, unit)
  // Both tubes use the same scale, from -20° to 50° Celsius.
  const level = (celsius) => `${clamp(((celsius + 20) / 70) * 100, 4, 100)}%`
  return (
    <>
      <div className="tubes">
        {[['Air', temp], ['Feels', feels]].map(([label, t]) => (
          <div key={label}>
            <i aria-hidden="true"><em style={{ height: level(t) }} /></i>
            <span>{label}<b>{formatTemp(t, unit)}</b></span>
          </div>
        ))}
      </div>
      <p>{gap === 0 ? 'Feels the same as the air' : `Feels ${Math.abs(gap)}° ${gap < 0 ? 'cooler' : 'warmer'} than the air`}</p>
    </>
  )
}

function Clouds({ value }) {
  const count = Math.round(value / 10)
  return (
    <>
      <div className="cloud-count" aria-hidden="true">
        {Array.from({ length: 10 }, (_, i) => (
          <svg key={i} className={i < count ? 'is-on' : ''} viewBox="4 6 58 46"><path d={CLOUD} /></svg>
        ))}
      </div>
      <p className="card-value">{value}%</p>
      <p>of the sky is covered</p>
    </>
  )
}

function Pressure({ value }) {
  const angle = clamp(((value - 970) / 80) * 180, 0, 180) - 90
  return (
    <>
      <svg className="dial" viewBox="0 0 200 116" aria-hidden="true">
        {Array.from({ length: 21 }, (_, i) => (
          <path key={i} className={i % 5 ? '' : 'dial-major'} d={i % 5 ? 'M100 14v9' : 'M100 14v16'} transform={`rotate(${i * 9 - 90} 100 100)`} />
        ))}
        <path className="dial-needle" d="M100 36l6 64h-12z" transform={`rotate(${angle} 100 100)`} />
        <circle cx="100" cy="100" r="11" />
      </svg>
      <p className="card-value">{value} hPa</p>
      <p>{Math.abs(value - 1013) <= 5 ? 'Close to average' : value > 1013 ? 'Higher than average' : 'Lower than average'}</p>
    </>
  )
}

function Visibility({ metres }) {
  const known = Number.isFinite(metres)
  const seen = known ? Math.ceil(clamp(metres, 1, 10000) / 2500) : 0
  return (
    <>
      <p className="card-value">{!known ? 'No data' : metres >= 10000 ? '10 km+' : `${(metres / 1000).toFixed(1)} km`}</p>
      <p>{!known ? 'Not reported for this city' : metres >= 10000 ? 'Clear into the distance' : 'How far you can see'}</p>
      <svg className="hills" viewBox="0 0 300 140" preserveAspectRatio="none" aria-hidden="true">
        {/* The nearest hill is last. Hills beyond the visibility fade out. */}
        {HILLS.map((d, i) => <path key={d} className={`hill-${i}${i >= HILLS.length - seen ? '' : ' is-hidden'}`} d={d} />)}
      </svg>
    </>
  )
}

function Details({ current, unit }) {
  const { main, sys, wind, clouds, visibility, dt, timezone } = current

  return (
    <section className="details" aria-labelledby="details-title">
      <h2 id="details-title">Right now in detail</h2>
      <div className="cards">
        <Card name="Sun" wide><SunPath dt={dt} sunrise={sys.sunrise} sunset={sys.sunset} timezone={timezone} /></Card>
        <Card name="Wind" look="ink"><Wind speed={wind.speed} deg={wind.deg} /></Card>
        <Card name="Humidity" look="blue"><Humidity value={main.humidity} /></Card>
        <Card name="Feels like"><Feels temp={main.temp} feels={main.feels_like} unit={unit} /></Card>
        <Card name="Pressure" look="sun"><Pressure value={main.pressure} /></Card>
        <Card name="Cloud cover"><Clouds value={clouds.all} /></Card>
        <Card name="Visibility" look="deep"><Visibility metres={visibility} /></Card>
      </div>
    </section>
  )
}

export default Details
