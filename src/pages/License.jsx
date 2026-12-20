import { Link } from 'react-router-dom'
import licence from '../../LICENSE?raw'
import PageHeader from '../components/PageHeader.jsx'
import { REPO_URL, SITE_NAME } from '../config.js'
import usePageTitle from '../hooks/usePageTitle.js'

const PARAGRAPHS = licence.trim().split(/\r?\n\r?\n/).slice(1)

function License() {
  usePageTitle('MIT License')

  return (
    <>
      <PageHeader title="MIT License">The code behind {SITE_NAME} is open source.</PageHeader>
      <article className="wrap prose">
        <p>
          You can use, change, share and sell this code, as long as you keep the notice below with it. It comes
          without a warranty.
        </p>
        <div className="license-text">
          {PARAGRAPHS.map((text) => <p key={text}>{text}</p>)}
        </div>
        <p>
          The license covers the code, not the weather data, which comes from OpenWeather under its own terms.
        </p>
        <p>
          The code is on <a href={REPO_URL} target="_blank" rel="noreferrer">GitHub</a>. Read
          more <Link to="/about">about us</Link>.
        </p>
      </article>
    </>
  )
}

export default License
