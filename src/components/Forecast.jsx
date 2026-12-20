import { useState } from 'react'
import ForecastCard from './ForecastCard.jsx'
import HourChart from './HourChart.jsx'
import { formatTemp, getDate, getDay, getTime } from '../function/index.js'

function Forecast({ days, forecast, unit }) {
  const [selected, setSelected] = useState(0)
  const { timezone } = forecast.city

  // What is left of today can be very short, so the first choice is always the next 24 hours.
  const next = forecast.list.slice(0, 8)
  const choices = [
    {
      key: 'next',
      name: 'Next 24 h',
      date: `From ${getTime(next[0].dt, timezone)}`,
      title: 'Next 24 hours',
      items: next,
      icon: next[0].weather[0].icon,
      description: next[0].weather[0].description,
      min: Math.min(...next.map((s) => s.main.temp_min)),
      max: Math.max(...next.map((s) => s.main.temp_max)),
    },
    ...days.filter((d) => !d.isToday).slice(0, 5).map((d) => ({
      ...d,
      name: getDay(d.dt, timezone),
      date: getDate(d.dt, timezone),
      title: `${getDay(d.dt, timezone)}, ${getDate(d.dt, timezone)}`,
      icon: d.icon.replace('n', 'd'),
    })),
  ]
  const low = Math.min(...choices.map((c) => c.min))
  const high = Math.max(...choices.map((c) => c.max))
  const percent = (value) => (value / (high - low || 1)) * 100
  const choice = choices[selected]

  return (
    <section className="forecast" aria-labelledby="forecast-title">
      <h2 id="forecast-title">5-day forecast</h2>
      <p className="section-note">Taller bars mean a bigger change between the low and the high. Choose one to see it in 3-hour steps.</p>
      <div className="days">
        {choices.map((c, i) => (
          <ForecastCard key={c.key} name={c.name} date={c.date} icon={c.icon} description={c.description}
            high={formatTemp(c.max, unit)} low={formatTemp(c.min, unit)}
            top={percent(high - c.max)} bottom={percent(c.min - low)}
            selected={i === selected} onSelect={() => setSelected(i)} />
        ))}
      </div>
      <div className="hours-title">
        <h3>{choice.title}</h3>
        <p><span className="key-line" /> Temperature <span className="key-bar" /> Chance of rain</p>
      </div>
      <HourChart key={choice.key} steps={choice.items} timezone={timezone} unit={unit} />
    </section>
  )
}

export default Forecast
