// localStorage can throw (private mode, blocked storage), so every access is guarded.
const PREFIX = 'weather-x:'

export function readStore(key, fallback) {
  try {
    const raw = localStorage.getItem(PREFIX + key)
    return raw === null ? fallback : JSON.parse(raw)
  } catch {
    return fallback
  }
}

export function writeStore(key, value) {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value))
  } catch {
    // Saving is a convenience; the app works without it.
  }
}

export function getRecentCities() {
  const list = readStore('recent', [])
  return Array.isArray(list) ? list.filter((c) => typeof c === 'string') : []
}

export function addRecentCity(city) {
  const rest = getRecentCities().filter((c) => c !== city)
  writeStore('recent', [city, ...rest].slice(0, 5))
}

export function clearRecentCities() {
  writeStore('recent', [])
}
