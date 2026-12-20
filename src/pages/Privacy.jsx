import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader.jsx'
import { POLICY_UPDATED } from '../config.js'
import usePageTitle from '../hooks/usePageTitle.js'

function Privacy() {
  usePageTitle('Privacy Policy')

  return (
    <>
      <PageHeader title="Privacy Policy">Last updated {POLICY_UPDATED}</PageHeader>
      <article className="wrap prose">
        <p>
          Weather X has no user accounts, advertising or analytics, and it sets no cookies. This page explains
          the little data the site does use.
        </p>
        <h2>Weather requests</h2>
        <p>
          When you search, your browser sends the city name to OpenWeather, which returns the weather. The home
          page also asks OpenWeather for the weather in the example city it shows. Like any
          site you connect to, OpenWeather also receives your IP address and basic browser details. Its use of
          that data is covered by its own privacy policy, which you can find on the{' '}
          <a href="https://openweathermap.org/" target="_blank" rel="noreferrer">OpenWeather website</a>.
        </p>
        <h2>Your location</h2>
        <p>
          The site asks for your location only when you select “Use my location”, and only if you allow it in your
          browser. Your position is rounded to about 1 km, then sent to OpenWeather. The rounded position appears
          in the page address, so it can remain in your browser history and in any link you share. You can
          withdraw permission at any time in your browser settings.
        </p>
        <h2>Data saved on your device</h2>
        <p>Your browser’s local storage keeps two things so they’re ready for your next visit:</p>
        <ul>
          <li>your choice of °C or °F</li>
          <li>the last five cities you searched for</li>
        </ul>
        <p>
          We can’t see this data. Select “Clear” beside your recent cities to remove them, or clear this site’s
          data in your browser to remove both.
        </p>
        <h2>Hosting</h2>
        <p>
          The company that hosts this site may keep standard server logs, such as IP addresses, page requests and
          times, to run and protect its service.
        </p>
        <h2>Contact form</h2>
        <p>
          The form on the <Link to="/contact">Contact page</Link> opens GitHub with your message filled in. Nothing
          is posted until you submit it there. Posts are public and covered by GitHub’s own privacy statement.
        </p>
        <h2>Changes to this policy</h2>
        <p>If the site starts using data differently, this page and the date at the top will change.</p>
        <h2>Questions</h2>
        <p>For anything about privacy on this site, use the <Link to="/contact">Contact page</Link>.</p>
      </article>
    </>
  )
}

export default Privacy
