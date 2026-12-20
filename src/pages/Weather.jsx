import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { fetchWeather } from '../api/weather.js'
import CityLinks from '../components/CityLinks.jsx'
import Now from '../components/Now.jsx'
import Report from '../components/Report.jsx'
import ReportSkeleton, { NowSkeleton } from '../components/ReportSkeleton.jsx'
import SearchBar from '../components/SearchBar.jsx'
import Sky from '../components/Sky.jsx'
import { groupByDay } from '../function/index.js'
import { addRecentCity } from '../function/storage.js'
import usePageTitle from '../hooks/usePageTitle.js'

function Weather({ unit }) {
  const [params] = useSearchParams()
  const q = params.get('q')?.trim() ?? ''
  const lat = params.get('lat') ?? ''
  const lon = params.get('lon') ?? ''
  const hasPlace = Boolean(q || (lat && lon))

  const [attempt, setAttempt] = useState(0)
  const [result, setResult] = useState({ key: null })
  const key = JSON.stringify([q, lat, lon, attempt])

  useEffect(() => {
    if (!hasPlace) return undefined
    const controller = new AbortController()
    fetchWeather(q ? { q } : { lat, lon }, controller.signal)
      .then((data) => {
        if (controller.signal.aborted) return
        // Only typed searches are remembered, never a position from the browser.
        if (q) addRecentCity([data.current.name, data.current.sys.country].filter(Boolean).join(', '))
        setResult({ key, data })
      })
      .catch((error) => {
        if (!controller.signal.aborted) setResult({ key, error })
      })
    return () => controller.abort()
  }, [key, hasPlace, q, lat, lon])

  // A result for an earlier search never shows under a newer one.
  const { data, error } = result.key === key ? result : {}
  const loading = hasPlace && !data && !error
  const days = data ? groupByDay(data.forecast.list, data.forecast.city.timezone, data.current) : []
  // The panel follows the sky in that city: blue by day, navy with stars at night.
  const icon = data?.current.weather[0].icon ?? ''
  const night = icon.endsWith('n')
  const stars = icon === '01n' || icon === '02n'
  usePageTitle(data ? `Weather in ${data.current.name}` : 'Weather')

  return (
    <>
      <div className={night ? 'panel search-band is-night' : 'panel search-band'}>
        <Sky stars={stars} />
        <div className="wrap">
          <SearchBar key={q} initialValue={q} />
          {loading && <NowSkeleton />}
          {data && <Now current={data.current} today={days.find((d) => d.isToday)} unit={unit} />}
        </div>
      </div>
      <div className="wrap report">
        {!hasPlace && (
          <div className="message">
            <h1>Which city do you want to check?</h1>
            <p>Search above, or start with one of these.</p>
            <CityLinks />
          </div>
        )}
        {loading && <ReportSkeleton />}
        {error && (
          <div className="message" role="alert">
            <h1>{error.title ?? 'Couldn’t load the weather'}</h1>
            <p>{error.title ? error.message : 'Something went wrong. Try again.'}</p>
            <button type="button" className="button" onClick={() => setAttempt((n) => n + 1)}>Try again</button>
          </div>
        )}
        {data && <Report key={key} data={data} days={days} unit={unit} />}
      </div>
    </>
  )
}

export default Weather
