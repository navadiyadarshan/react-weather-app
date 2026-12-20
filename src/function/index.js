// The API gives UTC seconds plus the city's offset. Shifting by the offset and
// formatting as UTC shows the city's local time on any visitor's device.
const toCityDate = (timestamp, timezone) => new Date((timestamp + timezone) * 1000)

const format = (timestamp, timezone, options) =>
  toCityDate(timestamp, timezone).toLocaleString('en-US', { ...options, timeZone: 'UTC' })

const getDay = (timestamp, timezone, weekday = 'long') => format(timestamp, timezone, { weekday })

const getDate = (timestamp, timezone) => format(timestamp, timezone, { day: 'numeric', month: 'short' })

// Sunrise and sunset are 0 where the sun doesn't rise or set that day.
const getTime = (timestamp, timezone) =>
  timestamp ? format(timestamp, timezone, { hour: 'numeric', minute: '2-digit' }) : 'None today'

// Adding 0 turns -0 into 0.
const toUnit = (celsius, unit) => Math.round(unit === 'F' ? (celsius * 9) / 5 + 32 : celsius) + 0

const formatTemp = (celsius, unit) => `${toUnit(celsius, unit)}°`

const formatDuration = (seconds) => {
  const minutes = Math.round(seconds / 60)
  return `${Math.floor(minutes / 60)} h ${minutes % 60} min`
}

// The API reports wind in metres per second for metric requests.
const formatWind = (metresPerSecond) => `${Math.round(metresPerSecond * 3.6)} km/h`

// Groups the 3-hour forecast steps into days on the city's own calendar.
// The forecast only covers the hours still to come, so the current reading is
// included in today's low and high.
const groupByDay = (steps, timezone, current) => {
  const dayKey = (dt) => toCityDate(dt, timezone).toISOString().slice(0, 10)
  const today = dayKey(current.dt)
  const days = new Map()
  for (const step of steps) {
    const key = dayKey(step.dt)
    if (!days.has(key)) days.set(key, [])
    days.get(key).push(step)
  }
  return [...days].map(([key, items]) => {
    const hourGap = (s) => Math.abs(toCityDate(s.dt, timezone).getUTCHours() - 13)
    const midday = items.reduce((a, b) => (hourGap(b) < hourGap(a) ? b : a))
    const now = key === today ? [current.main.temp] : []
    return {
      key,
      isToday: key === today,
      items,
      dt: items[0].dt,
      min: Math.min(...now, ...items.map((s) => s.main.temp_min)),
      max: Math.max(...now, ...items.map((s) => s.main.temp_max)),
      icon: midday.weather[0].icon,
      description: midday.weather[0].description,
    }
  })
}

export { getDay, getDate, getTime, toUnit, formatTemp, formatDuration, formatWind, groupByDay }
