import WeatherIcon from './WeatherIcon.jsx'

// One day as a column. top and bottom place its bar on the scale all the days share.
function ForecastCard({ name, date, icon, description, high, low, top, bottom, selected, onSelect }) {
  return (
    <button type="button" className="day" aria-pressed={selected} onClick={onSelect}
      aria-label={`${name}, ${date}: ${description}, high ${high}, low ${low}`}>
      <span className="day-name">{name}<small>{date}</small></span>
      <WeatherIcon code={icon} size={52} />
      <span className="tower">
        <span className="tower-bar" style={{ top: `${top}%`, bottom: `${bottom}%` }}>
          <b>{high}</b>
          <i>{low}</i>
        </span>
      </span>
    </button>
  )
}

export default ForecastCard
