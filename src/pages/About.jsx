import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import PageHeader from '../components/PageHeader.jsx'
import { AUTHOR, PORTFOLIO_URL, PROFILE_URL, REPO_URL, SITE_NAME } from '../config.js'
import usePageTitle from '../hooks/usePageTitle.js'

const PROMISES = [
  ['Free', 'Checking the weather costs nothing, and there is no account to create.'],
  ['Private', 'No advertising, no analytics and no cookies.'],
  ['In the city’s own time', 'Sunrise, sunset and every forecast hour use the local time of the city you searched for.'],
  ['Clear about its limits', 'Later days are less certain than the first. For severe weather, follow your national weather service.'],
]

const FREEDOMS = ['use it for anything, including paid work', 'change it to suit you', 'share it, or sell your own version']

const TOOLS = [
  ['React', 'https://react.dev', 'MIT'],
  ['React Router', 'https://reactrouter.com', 'MIT'],
  ['Vite', 'https://vite.dev', 'MIT'],
  ['Figtree font', 'https://fonts.google.com/specimen/Figtree', 'OFL'],
]

const Out = ({ href, children }) => <a href={href} target="_blank" rel="noreferrer">{children}</a> // eslint-disable-line react/prop-types

function About() {
  usePageTitle('About us')

  return (
    <>
      <PageHeader title="About us">{SITE_NAME} is a small weather website, made by one person.</PageHeader>
      <div className="wrap about">
        <div className="tile maker">
          <span aria-hidden="true">DN</span>
          <h2>{AUTHOR}</h2>
          <p>Full stack developer</p>
          <p>Anand, Gujarat, India</p>
          <ul>
            <li><Out href={PORTFOLIO_URL}><Icon name="globe" size={20} /> My website</Out></li>
            <li><Out href={PROFILE_URL}><Icon name="code" size={20} /> GitHub</Out></li>
            <li><Link to="/contact"><Icon name="mail" size={20} /> Contact</Link></li>
          </ul>
        </div>
        <article className="prose">
          <h2>What it does</h2>
          <p>
            {SITE_NAME} answers two questions: what is the weather like there now, and what will it be like over the
            next 5 days? Enter a city, and the report opens on one page. There is nothing to install and no account
            to create.
          </p>

          <h2>Who makes it</h2>
          <p>
            {SITE_NAME} is designed and built by {AUTHOR}, a full stack developer from Anand in Gujarat, India, with
            a BSc in Computer Science from M.B. Patel Science College, Sardar Patel University.
          </p>
          <p>
            Darshan also makes <Out href="https://digi-todos.netlify.app">Digi Todos</Out>, a free to-do list for
            daily, weekly and one-off tasks.
          </p>

          <h2>What you can count on</h2>
          <ul className="promises">
            {PROMISES.map(([title, text]) => <li key={title}><b>{title}</b><p>{text}</p></li>)}
          </ul>

          <h2>Where the data comes from</h2>
          <p>
            Readings and forecasts come from <Out href="https://openweathermap.org/">OpenWeather</Out>. {SITE_NAME}{' '}
            requests them when you search, then shows them in the unit you choose. It does not make its own
            predictions.
          </p>

          <h2>Open source</h2>
          <p>The code is public under the MIT License. You are free to:</p>
          <ul className="freedoms">
            {FREEDOMS.map((item) => <li key={item}><Icon name="check" size={18} /> {item}</li>)}
          </ul>
          <p>
            In return, keep the copyright and license notice with your copy. The code comes without a warranty, and
            the license does not cover the weather data.
          </p>
          <p className="about-links">
            <Link className="button" to="/mit-license">Read the license</Link>
            <Out href={REPO_URL}>See the code on GitHub</Out>
          </p>

          <h2>What it is built with</h2>
          <p>These open source projects do a lot of the work, each under its own license.</p>
          <ul className="tools">
            {TOOLS.map(([name, url, license]) => <li key={name}><Out href={url}>{name}</Out> <span>{license}</span></li>)}
          </ul>
        </article>
      </div>
    </>
  )
}

export default About
