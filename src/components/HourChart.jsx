import { useState } from 'react'
import Icon from './Icon.jsx'
import WeatherIcon from './WeatherIcon.jsx'
import { formatTemp, formatWind, getTime } from '../function/index.js'

const HEIGHT = 130
const TOP = 42 // room for the label above the highest point
const RANGE = 64

// The temperature as a smooth line, with a column for each 3-hour step.
function HourChart({ steps, timezone, unit }) {
  const [active, setActive] = useState(0)
  const temps = steps.map((s) => s.main.temp)
  const max = Math.max(...temps)
  const span = max - Math.min(...temps)
  const points = temps.map((t, i) => [i * 100 + 50, TOP + (span ? ((max - t) / span) * RANGE : RANGE / 2)])

  const curve = points.slice(1).map(([x, y], i) => {
    const [x0, y0] = points[i]
    return `C${x0 + 50} ${y0} ${x - 50} ${y} ${x} ${y}`
  }).join('')
  const line = `M${points[0].join(' ')}${curve}`
  const step = steps[active]

  return (
    <>
      <div className="hours-scroll">
        <div className="hours" style={{ minWidth: steps.length * 76, maxWidth: steps.length * 145 }}>
          <svg viewBox={`0 0 ${steps.length * 100} ${HEIGHT}`} preserveAspectRatio="none" aria-hidden="true">
            <path className="curve-area" d={`${line}V${HEIGHT}H50Z`} />
            <path className="curve-line" d={line} />
          </svg>
          {steps.map((s, i) => {
            const rain = Math.round((s.pop ?? 0) * 100)
            return (
              <button key={s.dt} type="button" className="hour" aria-pressed={i === active}
                onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} onClick={() => setActive(i)}>
                <span className="hour-time">{getTime(s.dt, timezone)}</span>
                <WeatherIcon code={s.weather[0].icon} size={40} />
                <span className="hour-plot"><b style={{ top: points[i][1] }}>{formatTemp(s.main.temp, unit)}</b></span>
                <span className="hour-rain"><i><em style={{ height: `${rain}%` }} /></i><span className="sr-only">Chance of rain </span>{rain}%</span>
              </button>
            )
          })}
        </div>
      </div>
      <p className="hour-detail" aria-live="polite">
        <strong>{getTime(step.dt, timezone)}</strong>
        <span className="capital">{step.weather[0].description}</span>
        <span>Feels like {formatTemp(step.main.feels_like, unit)}</span>
        <span><Icon name="wind" size={18} /> {formatWind(step.wind.speed)}</span>
        <span><Icon name="drop" size={18} /> {step.main.humidity}% humidity</span>
      </p>
    </>
  )
}

export default HourChart
