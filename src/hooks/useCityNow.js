import { useEffect, useState } from 'react'
import { fetchCityNow } from '../api/weather.js'

// Current weather for one city: null while loading or if the request fails.
export default function useCityNow(city) {
  const [result, setResult] = useState({ city: null, data: null })

  useEffect(() => {
    let active = true
    fetchCityNow(city)
      .then((data) => active && setResult({ city, data }))
      .catch(() => active && setResult({ city, data: null }))
    return () => {
      active = false
    }
  }, [city])

  return { data: result.city === city ? result.data : null, loading: result.city !== city }
}
