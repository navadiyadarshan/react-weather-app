import { Link } from 'react-router-dom'
import CityLinks from '../components/CityLinks.jsx'
import FaqList from '../components/FaqList.jsx'
import Icon from '../components/Icon.jsx'
import SearchBar from '../components/SearchBar.jsx'
import SectionTitle from '../components/SectionTitle.jsx'
import Sky from '../components/Sky.jsx'
import Bento from '../components/home/Bento.jsx'
import HowItWorks from '../components/home/HowItWorks.jsx'
import ReportTiles from '../components/home/ReportTiles.jsx'
import TryIt from '../components/home/TryIt.jsx'
import { FAQ } from '../faqData.js'
import usePageTitle from '../hooks/usePageTitle.js'

function Home({ unit, onUnitChange }) {
  usePageTitle()

  return (
    <>
      <section className="panel hero">
        <Sky sun />
        <div className="wrap hero-content">
          <h1>Check the weather in any city</h1>
          <p>Enter a city to see its weather now and for the next 5 days. Free, with no account.</p>
          <SearchBar />
          <CityLinks />
        </div>
      </section>

      <section className="wrap section">
        <SectionTitle label="The report" title="One search, the full picture">
          What it’s like now, what matters today, and what’s coming this week.
        </SectionTitle>
        <ReportTiles />
        {/* <TryIt unit={unit} /> */}
      </section>

      <section className="wrap section">
        <SectionTitle label="How it works" title="From city name to forecast">
          Watch it play, or choose a step.
        </SectionTitle>
        <HowItWorks />
      </section>

      <section className="wrap section">
        <SectionTitle label="In the details" title="Made to be read quickly" />
        <Bento unit={unit} onUnitChange={onUnitChange} />
      </section>

      <section className="wrap section faq-section">
        <div>
          <p className="section-label">Questions</p>
          <h2>Good to know</h2>
          <Link className="button" to="/faq">Read all questions <Icon name="arrow" size={18} /></Link>
        </div>
        <FaqList items={FAQ.slice(0, 5)} />
      </section>

      <section className="panel cta">
        <Sky />
        <div className="wrap">
          <h2>What’s it like where you’re going?</h2>
          <p>Enter a city and find out.</p>
          <SearchBar />
        </div>
      </section>
    </>
  )
}

export default Home
