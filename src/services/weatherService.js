const API_KEY = '7d896515cb31c150944fbcca4d39a2e8'
const BASE_URL = 'https://api.openweathermap.org/data/2.5'

async function fetchJSON(url) {
  const response = await fetch(url)
  if (!response.ok) {
    let message = 'Something went wrong. Please try again.'
    try {
      const data = await response.json()
      if (data.message === 'city not found') {
        message = 'City not found. Please check the name and try again.'
      } else if (data.message) {
        message = data.message
      }
    } catch {
      // Keep default message
    }
    const error = new Error(message)
    error.status = response.status
    throw error
  }
  return response.json()
}

export async function searchCityWeather(city) {
  const url = `${BASE_URL}/geocoding/1.0/direct?q=${encodeURIComponent(city)}&limit=1&appid=${API_KEY}`
  const data = await fetchJSON(url)
  if (!data.length) {
    const error = new Error('City not found. Please check the name and try again.')
    error.status = 404
    throw error
  }
  return data[0]
}

export async function getWeatherByCoordinates(latitude, longitude, units = 'metric') {
  const url = `${BASE_URL}/weather?lat=${latitude}&lon=${longitude}&units=${units}&appid=${API_KEY}`
  const data = await fetchJSON(url)
  return normalizeWeatherData(data)
}

export async function getForecastByCoordinates(latitude, longitude, units = 'metric') {
  const url = `${BASE_URL}/forecast?lat=${latitude}&lon=${longitude}&units=${units}&appid=${API_KEY}`
  const data = await fetchJSON(url)
  return normalizeForecastData(data)
}

export async function getWeatherByCity(city, units = 'metric') {
  const url = `${BASE_URL}/weather?q=${encodeURIComponent(city)}&units=${units}&appid=${API_KEY}`
  const data = await fetchJSON(url)
  return normalizeWeatherData(data)
}

export async function getForecastByCity(city, units = 'metric') {
  const url = `${BASE_URL}/forecast?q=${encodeURIComponent(city)}&units=${units}&appid=${API_KEY}`
  const data = await fetchJSON(url)
  return normalizeForecastData(data)
}

function normalizeWeatherData(data) {
  return {
    city: data.name,
    country: data.sys?.country,
    temperature: data.main?.temp,
    feelsLike: data.main?.feels_like,
    condition: data.weather?.[0]?.description,
    conditionMain: data.weather?.[0]?.main,
    icon: data.weather?.[0]?.icon,
    humidity: data.main?.humidity,
    pressure: data.main?.pressure,
    visibility: data.main?.visibility,
    windSpeed: data.wind?.speed,
    windDirection: data.wind?.deg,
    cloudiness: data.clouds?.all,
    sunrise: data.sys?.sunrise,
    sunset: data.sys?.sunset,
    timezone: data.timezone,
    coordinates: { lat: data.coord?.lat, lon: data.coord?.lon },
    uvIndex: null,
  }
}

function normalizeForecastData(data) {
  const hourly = data.list
    .slice(0, 24)
    .map((item) => ({
      time: item.dt,
      temperature: item.main.temp,
      feelsLike: item.main.feels_like,
      condition: item.weather[0].description,
      conditionMain: item.weather[0].main,
      icon: item.weather[0].icon,
      humidity: item.main.humidity,
      precipitation: item.pop ?? 0,
      windSpeed: item.wind?.speed,
    }))

  const dailyMap = new Map()
  for (const item of data.list) {
    const date = new Date(item.dt * 1000)
    const key = date.toDateString()
    if (!dailyMap.has(key)) {
      dailyMap.set(key, {
        date: item.dt,
        dayName: date.toLocaleDateString('en-US', { weekday: 'short' }),
        temperatureMax: item.main.temp_max,
        temperatureMin: item.main.temp_min,
        condition: item.weather[0].description,
        conditionMain: item.weather[0].main,
        icon: item.weather[0].icon,
        precipitation: item.pop ?? 0,
        humidity: item.main.humidity,
      })
    } else {
      const entry = dailyMap.get(key)
      entry.temperatureMax = Math.max(entry.temperatureMax, item.main.temp_max)
      entry.temperatureMin = Math.min(entry.temperatureMin, item.main.temp_min)
      entry.precipitation = Math.max(entry.precipitation, item.pop ?? 0)
    }
  }

  return {
    hourly,
    daily: Array.from(dailyMap.values()).slice(0, 7),
  }
}

export { normalizeWeatherData, normalizeForecastData }
