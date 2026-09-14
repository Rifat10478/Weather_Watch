import { useState, useEffect } from 'react'
import { Search } from 'lucide-react'
import { Navbar } from '../components/Navbar'
import { SearchBar } from '../components/SearchBar'
import { LocationButton } from '../components/LocationButton'
import { CurrentWeather } from '../components/CurrentWeather'
import { HourlyForecast } from '../components/HourlyForecast'
import { DailyForecast } from '../components/DailyForecast'
import { WeatherDetails } from '../components/WeatherDetails'
import { FavoriteCities } from '../components/FavoriteCities'
import { SearchHistory } from '../components/SearchHistory'
import { LoadingSkeleton } from '../components/LoadingSkeleton'
import { ErrorMessage } from '../components/ErrorMessage'
import { EmptyState } from '../components/EmptyState'
import { useWeatherByCity, useWeatherByCoordinates, useForecastByCity, useForecastByCoordinates } from '../hooks/useWeather'
import { useGeolocation } from '../hooks/useGeolocation'
import { useLocalStorage } from '../hooks/useLocalStorage'

export default function Home() {
  const [unit, setUnit] = useLocalStorage('weather_unit', 'metric')
  const [searchType, setSearchType] = useState(null)
  const { position, loading: geoLoading, error: geoError, request: triggerGeolocation } = useGeolocation()
  const [selectedCity, setSelectedCity] = useState('')
  const [coords, setCoords] = useState(null)

  const { data: weather, isLoading: weatherLoading, isError: weatherError, refetch: refetchWeather } = useWeatherByCity(
    selectedCity, unit, !!selectedCity
  )

  const { data: forecast, isLoading: forecastLoading, isError: forecastError, refetch: refetchForecast } = useForecastByCity(
    selectedCity, unit, !!selectedCity
  )

  const { data: weatherCoords, isLoading: weatherCoordsLoading, isError: weatherCoordsError, refetch: refetchWeatherCoords } = useWeatherByCoordinates(
    coords?.lat, coords?.lon, unit, !!coords
  )

  const { data: forecastCoords, isLoading: forecastCoordsLoading, isError: forecastCoordsError, refetch: refetchForecastCoords } = useForecastByCoordinates(
    coords?.lat, coords?.lon, unit, !!coords
  )

  const currentWeather = weather || weatherCoords
  const currentForecast = forecast || forecastCoords
  const isLoading = weatherLoading || forecastLoading || weatherCoordsLoading || forecastCoordsLoading
  const isError = weatherError || forecastError || weatherCoordsError || forecastCoordsError

  function handleSearch(city) {
    setSelectedCity(city)
    setSearchType('city')
    setCoords(null)
  }

  function handleLocation() {
    triggerGeolocation()
    setSearchType('location')
  }

  function handleUnitToggle() {
    setUnit((prev) => (prev === 'metric' ? 'imperial' : 'metric'))
  }

  function updateHistory(city) {
    setSelectedCity(city)
    setSearchType('city')
    setCoords(null)
  }

  useEffect(() => {
    if (position && searchType === 'location') {
      setCoords({ lat: position.latitude, lon: position.longitude })
    }
  }, [position, searchType])

  const renderContent = () => {
    if (isLoading) return <LoadingSkeleton />
    if (isError) {
      const message = weatherError?.message || forecastError?.message || weatherCoordsError?.message || forecastCoordsError?.message || 'Unable to fetch weather data. Please try again.'
      return <ErrorMessage message={message} onRetry={() => {
        refetchWeather()
        refetchForecast()
        refetchWeatherCoords()
        refetchForecastCoords()
      }} />
    }
    if (!currentWeather) {
      return (
        <div className="w-full max-w-5xl mx-auto p-4 space-y-6">
          <EmptyState
            icon={Search}
            title="Welcome to Weather Watch"
            message="Search for a city or use your current location to see weather information."
          />
          <FavoriteCities unit={unit} onSelect={updateHistory} />
          <SearchHistory onSelect={updateHistory} />
        </div>
      )
    }

    return (
      <div className="w-full max-w-5xl mx-auto p-4 space-y-6">
        <CurrentWeather data={currentWeather} unit={unit} />
        <HourlyForecast data={currentForecast?.hourly} unit={unit} />
        <DailyForecast data={currentForecast?.daily} unit={unit} />
        <WeatherDetails data={currentWeather} unit={unit} />
        <FavoriteCities unit={unit} onSelect={updateHistory} />
        <SearchHistory onSelect={updateHistory} />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <Navbar unit={unit} onUnitToggle={handleUnitToggle} />

        <section aria-label="Search section">
          <SearchBar onSearch={handleSearch} loading={isLoading} />
          <div className="mt-3 flex items-center justify-center gap-3 flex-wrap">
            <LocationButton onClick={handleLocation} loading={geoLoading} />
            {(geoError || weatherCoordsError) && (
              <p className="text-sm text-white/60 text-center w-full">{geoError || weatherCoordsError?.message}</p>
            )}
          </div>
        </section>

        {renderContent()}
      </div>
    </div>
  )
}