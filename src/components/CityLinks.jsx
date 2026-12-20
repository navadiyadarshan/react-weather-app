import { useState } from 'react'
import { Link } from 'react-router-dom'
import { POPULAR_CITIES } from '../config.js'
import { clearRecentCities, getRecentCities } from '../function/storage.js'

function CityLinks() {
  const [recent, setRecent] = useState(getRecentCities)
  const cities = recent.length ? recent : POPULAR_CITIES

  const handleClear = () => {
    clearRecentCities()
    setRecent([])
  }

  return (
    <div className="city-links">
      <span>{recent.length ? 'Recent:' : 'Popular:'}</span>
      {cities.map((city) => (
        <Link key={city} to={`/weather?${new URLSearchParams({ q: city })}`}>{city}</Link>
      ))}
      {recent.length > 0 && <button type="button" onClick={handleClear}>Clear</button>}
    </div>
  )
}

export default CityLinks
