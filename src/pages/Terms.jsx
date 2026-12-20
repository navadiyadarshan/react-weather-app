import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader.jsx'
import { POLICY_UPDATED } from '../config.js'
import usePageTitle from '../hooks/usePageTitle.js'

function Terms() {
  usePageTitle('Terms of Use')

  return (
    <>
      <PageHeader title="Terms of Use">Last updated {POLICY_UPDATED}</PageHeader>
      <article className="wrap prose">
        <p>By using Weather X, you agree to these terms. If you don’t agree, please don’t use the site.</p>
        <h2>Using the site</h2>
        <p>The site is free to use. Don’t disrupt it, try to bypass its limits, or send it automated requests in bulk.</p>
        <h2>Weather information</h2>
        <p>
          Weather data is for general information. It can be late, incomplete or wrong. Don’t rely on it for
          decisions about safety, travel, aviation, boating or farming. In severe weather, follow your national
          weather service and local authorities.
        </p>
        <h2>Data from others</h2>
        <p>
          Weather data is provided by OpenWeather and remains subject to its terms. Links to other sites are
          provided for convenience, and we aren’t responsible for their content.
        </p>
        <h2>Open source code</h2>
        <p>
          These terms are for the website. Its code is open source, and you can copy and change it under
          the <Link to="/mit-license">MIT License</Link>. That license does not cover the weather data.
        </p>
        <h2>Availability</h2>
        <p>
          The site is provided as it is, without a promise that it will always be available or free of errors. It
          may change or stop at any time.
        </p>
        <h2>Liability</h2>
        <p>
          As far as the law allows, we aren’t liable for losses that result from using the site or relying on its
          weather information.
        </p>
        <h2>Privacy</h2>
        <p>The <Link to="/privacy">Privacy Policy</Link> explains how the site uses data.</p>
        <h2>Changes to these terms</h2>
        <p>We may update these terms. The date at the top shows when they last changed.</p>
      </article>
    </>
  )
}

export default Terms
