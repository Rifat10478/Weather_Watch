import { WeatherIcon } from './WeatherIcon'
import { formatTemperature } from '../utils/formatTemperature'
import { formatShortDate } from '../utils/formatDate'

export function DailyForecast({ data, unit }) {
  if (!data || !data.length) return null

  return (
    <section className="bg-white/20 dark:bg-slate-800/50 rounded-2xl p-5 shadow-md">
      <h3 className="text-white dark:text-white font-semibold mb-3 text-lg">7-Day Forecast</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3" role="list">
        {data.map((item, index) => (
          <div
            key={item.date || index}
            className="bg-white/15 dark:bg-slate-700/40 rounded-xl p-3 flex items-center gap-3"
            role="listitem"
          >
            <div className="w-10 text-xs font-medium text-right opacity-80 min-w-[50px]">
              {index === 0 ? 'Today' : formatShortDate(item.date)}
            </div>
            {item.icon && (
              <WeatherIcon conditionMain={item.conditionMain} size={28} className="text-white" />
            )}
            <div className="flex-1 text-sm capitalize opacity-90">{item.condition}</div>
            <div className="text-sm font-medium min-w-[70px] text-right">
              {formatTemperature(item.temperatureMax, unit === 'metric' ? 'C' : 'F')} / {formatTemperature(item.temperatureMin, unit === 'metric' ? 'C' : 'F')}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}