import { Star } from 'lucide-react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { WeatherIcon } from './WeatherIcon'
import { formatTemperature } from '../utils/formatTemperature'

export function FavoriteCities({ unit, onSelect }) {
  const [favorites, setFavorites] = useLocalStorage('weather_favorites', [])

  if (!favorites.length) {
    return (
      <div className="bg-white/20 dark:bg-slate-800/50 rounded-2xl p-5 shadow-md">
        <p className="text-white/80 text-sm text-center py-4">No favorite cities yet. Click the star on weather cards to add them!</p>
      </div>
    )
  }

  function removeFavorite(city) {
    setFavorites((prev) => prev.filter((c) => c.name !== city.name))
  }

  return (
    <div className="bg-white/20 dark:bg-slate-800/50 rounded-2xl p-5 shadow-md">
      <h3 className="text-white dark:text-white font-semibold mb-3 text-lg">Favorite Cities</h3>
      <div className="space-y-2" role="list">
        {favorites.map((city) => (
          <div key={city.name} className="flex items-center justify-between bg-white/10 rounded-lg p-2">
            <button
              onClick={() => onSelect(city.name)}
              className="flex items-center gap-3 flex-1 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
            >
              <WeatherIcon conditionMain={city.conditionMain} size={24} className="text-white/70" />
              <div className="text-white dark:text-white text-sm font-medium">{city.name}</div>
              <div className="text-white/70 text-xs">{formatTemperature(city.temperature, unit === 'metric' ? 'C' : 'F')}</div>
            </button>
            <button
              onClick={() => removeFavorite(city)}
              className="p-1 text-white/60 hover:text-white transition focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
              aria-label={`Remove ${city.name} from favorites`}
            >
              <Star size={16} className="fill-current" />
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}