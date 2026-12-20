import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader.jsx'
import { REPO_URL } from '../config.js'
import usePageTitle from '../hooks/usePageTitle.js'

function About() {
  usePageTitle('About')

  return (
    <>
      <PageHeader title="About Weather X">A simple way to check the weather in any city.</PageHeader>
      <article className="wrap prose">
        <h2>What it does</h2>
        <p>
          Weather X answers two questions: what is the weather like there now, and what will it be
          like over the next 5 days? Enter a city, and the report opens on one page. There is
          nothing to install and no account to create.
        </p>
        <h2>Where the data comes from</h2>
        <p>
          Readings and forecasts come from{' '}
          <a href="https://openweathermap.org/" target="_blank" rel="noreferrer">OpenWeather</a>. Weather X
          requests them when you search, then shows them in the city’s local time and in the unit you choose.
        </p>
        <h2>How it’s built</h2>
        <p>
          The site is a React app built with Vite and plain CSS. The code is on{' '}
          <a href={REPO_URL} target="_blank" rel="noreferrer">GitHub</a>.
        </p>
        <h2>What to keep in mind</h2>
        <p>
          Forecasts change, and the later days are less certain than the first. For severe weather, follow your
          national weather service.
        </p>
        <p><Link className="button" to="/weather">Check a city</Link></p>
      </article>
    </>
  )
}

export default About
