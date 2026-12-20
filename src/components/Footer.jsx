import { Link } from 'react-router-dom'
import Logo from './Logo.jsx'
import { AUTHOR, POPULAR_CITIES, PORTFOLIO_URL } from '../config.js'

const GROUPS = [
  ['Site', [['/', 'Home'], ['/weather', 'Weather'], ['/about', 'About']]],
  ['Help', [['/faq', 'FAQ'], ['/contact', 'Contact']]],
  ['Legal', [['/privacy', 'Privacy Policy'], ['/terms', 'Terms of Use'], ['/mit-license', 'MIT License']]],
  ['Cities', POPULAR_CITIES.slice(0, 4).map((c) => [`/weather?q=${encodeURIComponent(c)}`, c])],
]

function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div className="footer-about">
          <Logo />
          <p>Current weather and a 5-day forecast for cities around the world.</p>
        </div>
        {GROUPS.map(([title, links]) => (
          <nav key={title} aria-label={title}>
            <h2>{title}</h2>
            <ul>
              {links.map(([to, label]) => <li key={to}><Link to={to}>{label}</Link></li>)}
            </ul>
          </nav>
        ))}
      </div>
      <div className="wrap footer-end">
        <p>© 2025 <a href={PORTFOLIO_URL} target="_blank" rel="noreferrer">{AUTHOR}</a>. Open source under the MIT License.</p>
        <p>Weather data by <a href="https://openweathermap.org/" target="_blank" rel="noreferrer">OpenWeather</a></p>
      </div>
    </footer>
  )
}

export default Footer
