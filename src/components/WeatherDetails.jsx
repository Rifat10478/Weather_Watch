import {
  Droplets, Wind, Gauge, Eye, Compass, Thermometer, Sunrise, Sunset,
} from 'lucide-react'
import { formatTemperature } from '../utils/formatTemperature'
import { formatTime } from '../utils/formatDate'
import { getWindDirection, getVisibilityLabel } from '../utils/weatherHelpers'

export function WeatherDetails({ data, unit }) {
  if (!data) return null

  const items = [
    { icon: Droplets, label: 'Humidity', value: data.humidity != null ? `${data.humidity}%` : '—' },
    { icon: Wind, label: 'Wind', value: data.windSpeed != null ? `${data.windSpeed} m/s` : '—' },
    { icon: Compass, label: 'Wind Dir', value: getWindDirection(data.windDirection) },
    { icon: Gauge, label: 'Pressure', value: data.pressure != null ? `${data.pressure} hPa` : '—' },
    { icon: Eye, label: 'Visibility', value: getVisibilityLabel(data.visibility) },
    { icon: Thermometer, label: 'Feels Like', value: formatTemperature(data.feelsLike, unit === 'metric' ? 'C' : 'F') },
    { icon: Sunrise, label: 'Sunrise', value: formatTime(data.sunrise) },
    { icon: Sunset, label: 'Sunset', value: formatTime(data.sunset) },
  ]

  return (
    <section className="bg-white/20 dark:bg-slate-800/50 rounded-2xl p-5 shadow-md">
      <h3 className="text-white dark:text-white font-semibold mb-3 text-lg">Weather Details</h3>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {items.map((item) => (
          <div key={item.label} className="bg-white/15 dark:bg-slate-700/40 rounded-xl p-3 flex flex-col items-center gap-1 text-center">
            <item.icon size={20} className="text-white/70" />
            <p className="text-xs opacity-70">{item.label}</p>
            <p className="text-sm font-medium">{item.value}</p>
          </div>
        ))}
      </div>
    </section>
  )
}