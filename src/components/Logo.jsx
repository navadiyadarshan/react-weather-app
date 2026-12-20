import { Link } from 'react-router-dom'
import WeatherIcon from './WeatherIcon.jsx'
import { SITE_NAME } from '../config.js'

function Logo({ onClick }) {
  return (
    <Link to="/" className="logo" onClick={onClick}>
      <WeatherIcon code="02d" size={36} />
      {SITE_NAME}
    </Link>
  )
}

export default Logo
