import { useEffect, useState } from 'react'
import Icon from '../Icon.jsx'
import UnitToggle from '../UnitToggle.jsx'
import { formatTemp } from '../../function/index.js'

const CLOCKS = [['London', 'Europe/London'], ['Mumbai', 'Asia/Kolkata'], ['Tokyo', 'Asia/Tokyo']]
const RAIN = [10, 20, 45, 80, 65, 30, 10]

const clock = (now, timeZone) =>
  now.toLocaleTimeString('en-US', { timeZone, hour: 'numeric', minute: '2-digit' })

function Bento({ unit, onUnitChange }) {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 15000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="bento">
      <div className="tile bento-clocks">
        <span className="badge"><Icon name="clock" /></span>
        <h3>Always local time</h3>
        <p>Every time in a report is the city’s own, wherever you are.</p>
        <ul>
          {CLOCKS.map(([city, zone]) => <li key={city}><span>{city}</span><b>{clock(now, zone)}</b></li>)}
        </ul>
      </div>
      <div className="tile bento-unit">
        <div>
          <h3>Celsius or Fahrenheit</h3>
          <p>Switch once, and the site remembers.</p>
        </div>
        <div className="bento-unit-row">
          <b>{formatTemp(31, unit)}</b>
          <UnitToggle unit={unit} onChange={onUnitChange} />
        </div>
      </div>
      <div className="tile bento-rain">
        <h3>Chance of rain</h3>
        <p>A percentage for every step of the forecast.</p>
        <div className="rain-bars" aria-hidden="true">
          {RAIN.map((value, i) => <i key={i} style={{ height: `${value}%` }} />)}
        </div>
      </div>
      <div className="tile bento-days">
        <b>5 days</b>
        <div>
          <h3>Ahead, in one list</h3>
          <p>Up to 40 steps per city, each three hours apart.</p>
        </div>
      </div>
      <div className="tile bento-free">
        <span className="badge"><Icon name="locate" /></span>
        <div>
          <h3>No account needed</h3>
          <p>Nothing to install or sign up for.</p>
        </div>
      </div>
    </div>
  )
}

export default Bento
