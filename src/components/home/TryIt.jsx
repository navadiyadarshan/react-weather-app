import { useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../Icon.jsx'
import WeatherIcon from '../WeatherIcon.jsx'
import { POPULAR_CITIES } from '../../config.js'
import { formatTemp, getDay, getTime } from '../../function/index.js'
import useCityNow from '../../hooks/useCityNow.js'

function TryIt({ unit }) {
  const [city, setCity] = useState(POPULAR_CITIES[0])
  const { data, loading } = useCityNow(city)

  return (
    <div className="tile try-it">
      <div className="try-it-form">
        <h3>Try it here</h3>
        <p>Pick a city. The panel shows its weather right now.</p>
        <div className="chips" role="group" aria-label="City">
          {POPULAR_CITIES.map((name) => (
            <button key={name} type="button" aria-pressed={name === city} onClick={() => setCity(name)}>{name}</button>
          ))}
        </div>
        <Link className="button" to={`/weather?${new URLSearchParams({ q: city })}`}>
          Open {city}’s report <Icon name="arrow" size={18} />
        </Link>
      </div>
      <div className="try-it-result" aria-live="polite">
        {data ? (
          <>
            <WeatherIcon code={data.weather[0].icon} size={120} />
            <div>
              <strong>{city}</strong>
              <b>{formatTemp(data.main.temp, unit)}</b>
              <span className="capital">{data.weather[0].description}</span>
              <span>{getDay(data.dt, data.timezone)}, {getTime(data.dt, data.timezone)}</span>
            </div>
          </>
        ) : (
          <p>{loading ? 'Loading the weather…' : 'Live weather isn’t available right now. Open the report to try again.'}</p>
        )}
      </div>
    </div>
  )
}

export default TryIt
