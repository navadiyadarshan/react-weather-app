import { useId, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Icon from './Icon.jsx'
import LiquidGlass from './LiquidGlass.jsx'

// Two decimals is about 1 km: enough for weather, without putting an exact position in the URL.
const round = (n) => n.toFixed(2)

function SearchBar({ initialValue = '' }) {
  const id = useId()
  const navigate = useNavigate()
  const [city, setCity] = useState(initialValue)
  const [error, setError] = useState('')
  const [locating, setLocating] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    const q = city.trim()
    if (!q) {
      setError('Enter a city name first.')
      return
    }
    setError('')
    navigate(`/weather?${new URLSearchParams({ q })}`)
  }

  const handleLocate = () => {
    if (!navigator.geolocation) {
      setError('This browser can’t share your location. Search for a city instead.')
      return
    }
    setError('')
    setLocating(true)
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setLocating(false)
        navigate(`/weather?${new URLSearchParams({ lat: round(coords.latitude), lon: round(coords.longitude) })}`)
      },
      (reason) => {
        setLocating(false)
        setError(
          reason.code === reason.PERMISSION_DENIED
            ? 'Location access is blocked. Allow it in your browser, or search for a city.'
            : 'We couldn’t find your location. Search for a city instead.'
        )
      },
      { timeout: 10000, maximumAge: 600000 }
    )
  }

  return (
    <div className="search">
      <LiquidGlass className="search-glass" radius={34} bevel={30} scale={80} tint={0.58}>
        <form className="search-box" role="search" onSubmit={handleSubmit} noValidate>
          <label htmlFor={id} className="sr-only">City name</label>
          <Icon name="pin" />
          <input id={id} type="search" placeholder="Enter a city, such as Surat" autoComplete="off" value={city}
            aria-invalid={Boolean(error)} aria-describedby={`${id}-error`}
            onChange={(e) => setCity(e.target.value)} />
          <button type="submit" className="button">Check weather <Icon name="arrow" size={20} /></button>
        </form>
      </LiquidGlass>
      <button type="button" className="locate" onClick={handleLocate} disabled={locating}>
        <Icon name="locate" size={20} /> {locating ? 'Finding your location…' : 'Use my location'}
      </button>
      <p id={`${id}-error`} className="search-error" role="alert">{error}</p>
    </div>
  )
}

export default SearchBar
