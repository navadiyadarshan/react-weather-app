import WeatherIcon from './WeatherIcon.jsx'
import { formatTemp, getDate, getDay, getTime } from '../function/index.js'

function Now({ current, today, unit }) {
  const { main, sys, dt, timezone } = current
  const { icon, description } = current.weather[0]

  return (
    <section className="now" aria-labelledby="city-name">
      <div>
        <h1 id="city-name">{[current.name, sys.country].filter(Boolean).join(', ')}</h1>
        <p>{getDay(dt, timezone)}, {getDate(dt, timezone)}, {getTime(dt, timezone)} local time</p>
        <p className="now-temp">{formatTemp(main.temp, unit)}<small>{unit}</small></p>
        <p className="now-text capital">{description}</p>
        {today && <p>High {formatTemp(today.max, unit)}, low {formatTemp(today.min, unit)}</p>}
      </div>
      <WeatherIcon code={icon} size={340} />
    </section>
  )
}

export default Now
