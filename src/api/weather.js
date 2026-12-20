const BASE = 'https://api.openweathermap.org/data/2.5'
const KEY = import.meta.env.VITE_APPID

const MESSAGES = {
  400: ['Enter a city name', 'We need a city name to look up the weather.'],
  401: ['Weather data is unavailable', 'The weather service rejected this site’s API key.'],
  404: ['City not found', 'Check the spelling, or add a country code, such as “Paris, FR”.'],
  429: ['Too many requests', 'The weather service is busy. Wait a minute, then try again.'],
}

export class WeatherError extends Error {
  constructor(status) {
    const [title, message] = MESSAGES[status] ?? [
      'Couldn’t load the weather',
      'Check your internet connection, then try again.',
    ]
    super(message)
    this.title = title
  }
}

async function request(path, place, signal) {
  const params = new URLSearchParams({ appid: KEY ?? '', units: 'metric', ...place })
  let response
  try {
    response = await fetch(`${BASE}/${path}?${params}`, { signal })
  } catch (error) {
    if (error.name === 'AbortError') throw error
    throw new WeatherError(0)
  }
  if (!response.ok) throw new WeatherError(response.status)
  return response.json()
}

// The home page shows a few cities. Keeping each answer for 10 minutes avoids
// asking again when visitors move between pages.
const KEEP_MS = 10 * 60 * 1000
const recent = new Map()

export function fetchCityNow(city) {
  const saved = recent.get(city)
  if (saved && Date.now() - saved.time < KEEP_MS) return saved.promise
  const promise = request('weather', { q: city })
  recent.set(city, { time: Date.now(), promise })
  promise.catch(() => recent.delete(city))
  return promise
}

// place is { q } for a city name, or { lat, lon } for coordinates.
export async function fetchWeather(place, signal) {
  const [current, forecast] = await Promise.all([
    request('weather', place, signal),
    request('forecast', place, signal),
  ])
  return { current, forecast }
}
