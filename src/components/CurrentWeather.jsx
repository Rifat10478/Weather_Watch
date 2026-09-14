import { WeatherIcon } from './WeatherIcon'
import { formatTemperature, formatFeelsLike } from '../utils/formatTemperature'
import { formatTime, formatDate } from '../utils/formatDate'
import { getWeatherBackground, getConditionLabel } from '../utils/weatherHelpers'

export function CurrentWeather({ data, unit }) {
  const isDay = data && data.icon && !data.icon.endsWith('n')
  const bg = getWeatherBackground(data?.conditionMain, isDay)

  return (
    <div className={`bg-gradient-to-br ${bg} rounded-2xl p-6 text-white shadow-lg`}>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <h2 className="text-xl font-bold">{data?.city}</h2>
          <p className="text-sm opacity-80">{data?.country ? `${data.country}` : ''}</p>
        </div>
        {data && (
          <p className="text-sm opacity-70">{formatDate(data.sunrise)}</p>
        )}
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-4 mt-4">
        {data?.icon && (
          <WeatherIcon conditionMain={data.conditionMain} size={72} className="text-white drop-shadow-md" />
        )}
        <div>
          <p className="text-6xl font-bold tracking-tight">
            {formatTemperature(data?.temperature, unit === 'metric' ? 'C' : 'F')}
          </p>
          <p className="text-lg opacity-90 capitalize">{data?.condition || ''}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5 text-sm">
        <div className="bg-white/15 rounded-lg p-3">
          <p className="opacity-70 text-xs">Feels Like</p>
          <p className="font-medium">{formatFeelsLike(data?.feelsLike, unit === 'metric' ? 'C' : 'F')}</p>
        </div>
        <div className="bg-white/15 rounded-lg p-3">
          <p className="opacity-70 text-xs">Humidity</p>
          <p className="font-medium">{data?.humidity != null ? `${data.humidity}%` : '—'}</p>
        </div>
        <div className="bg-white/15 rounded-lg p-3">
          <p className="opacity-70 text-xs">Wind</p>
          <p className="font-medium">{data?.windSpeed != null ? `${data.windSpeed} m/s` : '—'}</p>
        </div>
        <div className="bg-white/15 rounded-lg p-3">
          <p className="opacity-70 text-xs">Pressure</p>
          <p className="font-medium">{data?.pressure != null ? `${data.pressure} hPa` : '—'}</p>
        </div>
      </div>
    </div>
  )
}