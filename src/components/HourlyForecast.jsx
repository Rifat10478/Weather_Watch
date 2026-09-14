import { WeatherIcon } from './WeatherIcon'
import { formatTemperature } from '../utils/formatTemperature'
import { formatTime } from '../utils/formatDate'

export function HourlyForecast({ data, unit }) {
  if (!data || !data.length) return null

  return (
    <section className="bg-white/20 dark:bg-slate-800/50 rounded-2xl p-5 shadow-md">
      <h3 className="text-white dark:text-white font-semibold mb-3 text-lg">Hourly Forecast</h3>
      <div className="flex gap-3 overflow-x-auto pb-2 snap-x snap-mandatory" role="list">
        {data.map((item, index) => (
          <div
            key={item.time || index}
            className="min-w-[72px] snap-center bg-white/15 dark:bg-slate-700/40 rounded-xl p-3 flex flex-col items-center gap-1"
            role="listitem"
          >
            <p className="text-xs opacity-80">{formatTime(item.time)}</p>
            {item.icon && (
              <WeatherIcon conditionMain={item.conditionMain} size={28} className="text-white" />
            )}
            <p className="font-medium text-sm">{formatTemperature(item.temperature, unit === 'metric' ? 'C' : 'F')}</p>
            {item.precipitation > 0 && (
              <p className="text-xs opacity-70">{Math.round(item.precipitation * 100)}%</p>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}