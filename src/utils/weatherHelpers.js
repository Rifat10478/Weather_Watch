export function getWeatherBackground(conditionMain, isDay = true) {
  const main = (conditionMain || '').toLowerCase()
  const base = isDay ? 'from-blue-400' : 'from-slate-900'

  const map = {
    clear: isDay ? 'from-blue-400 to-blue-200' : 'from-slate-900 to-slate-700',
    clouds: isDay ? 'from-blue-300 to-gray-300' : 'from-slate-800 to-slate-600',
    mist: isDay ? 'from-gray-300 to-gray-200' : 'from-slate-800 to-slate-600',
    fog: isDay ? 'from-gray-300 to-gray-200' : 'from-slate-800 to-slate-600',
    drizzle: isDay ? 'from-slate-400 to-slate-300' : 'from-slate-800 to-slate-600',
    rain: isDay ? 'from-slate-500 to-slate-400' : 'from-slate-900 to-slate-700',
    thunderstorm: isDay ? 'from-slate-700 to-indigo-700' : 'from-slate-950 to-slate-800',
    snow: isDay ? 'from-blue-100 to-gray-200' : 'from-slate-900 to-slate-700',
    haze: isDay ? 'from-gray-300 to-gray-200' : 'from-slate-800 to-slate-600',
    smoke: isDay ? 'from-gray-400 to-gray-300' : 'from-slate-800 to-slate-600',
    dust: isDay ? 'from-orange-300 to-gray-300' : 'from-slate-800 to-slate-600',
    sand: isDay ? 'from-orange-300 to-gray-300' : 'from-slate-800 to-slate-600',
    ash: isDay ? 'from-gray-500 to-gray-400' : 'from-slate-900 to-slate-700',
    squall: isDay ? 'from-slate-500 to-slate-400' : 'from-slate-900 to-slate-700',
    tornado: isDay ? 'from-slate-800 to-indigo-800' : 'from-slate-950 to-slate-900',
  }

  return map[main] || (isDay ? 'from-blue-400 to-blue-200' : 'from-slate-900 to-slate-700')
}

export function getConditionLabel(conditionMain) {
  const labels = {
    Clear: 'Clear sky',
    Clouds: 'Partly cloudy',
    Rain: 'Rain',
    Drizzle: 'Drizzle',
    Thunderstorm: 'Thunderstorm',
    Snow: 'Snow',
    Mist: 'Mist',
    Fog: 'Fog',
    Haze: 'Haze',
    Smoke: 'Smoke',
    Dust: 'Dust',
    Sand: 'Sand',
    Ash: 'Ash',
    Squall: 'Squall',
    Tornado: 'Tornado',
  }
  return labels[conditionMain] || conditionMain || 'Unknown'
}

export function getWindDirection(deg) {
  if (deg === null || deg === undefined || Number.isNaN(deg)) return '—'
  const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW']
  const index = Math.round(((deg % 360) / 45) % 8)
  return directions[index]
}

export function getUVLevel(uv) {
  if (uv === null || uv === undefined || Number.isNaN(uv)) return { label: '—', color: 'text-gray-400' }
  if (uv <= 2) return { label: 'Low', color: 'text-green-500' }
  if (uv <= 5) return { label: 'Moderate', color: 'text-yellow-500' }
  if (uv <= 7) return { label: 'High', color: 'text-orange-500' }
  if (uv <= 10) return { label: 'Very High', color: 'text-red-500' }
  return { label: 'Extreme', color: 'text-purple-600' }
}

export function getVisibilityLabel(meters) {
  if (meters === null || meters === undefined || Number.isNaN(meters)) return '—'
  const km = meters / 1000
  if (km >= 10) return `${(km).toFixed(0)} km`
  return `${km.toFixed(1)} km`
}