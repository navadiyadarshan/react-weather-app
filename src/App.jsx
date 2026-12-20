import { useEffect, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Weather from './pages/Weather.jsx'
import About from './pages/About.jsx'
import Faq from './pages/Faq.jsx'
import Contact from './pages/Contact.jsx'
import Privacy from './pages/Privacy.jsx'
import Terms from './pages/Terms.jsx'
import License from './pages/License.jsx'
import NotFound from './pages/NotFound.jsx'
import { readStore, writeStore } from './function/storage.js'

const App = () => {
  const { pathname } = useLocation()
  const [unit, setUnit] = useState(() => (readStore('unit', 'C') === 'F' ? 'F' : 'C'))

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  const changeUnit = (next) => {
    setUnit(next)
    writeStore('unit', next)
  }

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header unit={unit} onUnitChange={changeUnit} />
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home unit={unit} onUnitChange={changeUnit} />} />
          <Route path="/weather" element={<Weather unit={unit} />} />
          <Route path="/about" element={<About />} />
          <Route path="/faq" element={<Faq />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/mit-license" element={<License />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

export default App
