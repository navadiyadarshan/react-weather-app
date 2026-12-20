import Icon from '../Icon.jsx'
import WeatherIcon from '../WeatherIcon.jsx'

const DAYS = [['Fri', '01d', 20, 90], ['Sat', '02d', 14, 78], ['Sun', '10d', 4, 52]]
const HOURS = [['9 AM', '02d'], ['12 PM', '01d'], ['3 PM', '10d']]

function ReportTiles() {
  return (
    <ul className="tiles">
      <li className="tile">
        <div className="tile-art art-blue" aria-hidden="true">
          <WeatherIcon code="02d" size={104} />
        </div>
        <h3>Current conditions</h3>
        <p>The temperature, what it feels like, and a plain description of the sky.</p>
      </li>
      <li className="tile">
        <div className="tile-art art-pale" aria-hidden="true">
          <div className="mini mini-days">
            {DAYS.map(([day, icon, left, right]) => (
              <div key={day}>
                <span>{day}</span><WeatherIcon code={icon} size={26} />
                <i><b style={{ left: `${left}%`, right: `${100 - right}%` }} /></i>
              </div>
            ))}
          </div>
        </div>
        <h3>5-day forecast</h3>
        <p>Each day’s low and high on one scale, so warm and cool days stand out.</p>
      </li>
      <li className="tile">
        <div className="tile-art art-sun" aria-hidden="true">
          <div className="mini mini-hours">
            {HOURS.map(([time, icon]) => (
              <div key={time}><span>{time}</span><WeatherIcon code={icon} size={44} /></div>
            ))}
          </div>
        </div>
        <h3>3-hour steps</h3>
        <p>Open any day to see how it changes, with the <Icon name="drop" size={16} /> chance of rain.</p>
      </li>
    </ul>
  )
}

export default ReportTiles
