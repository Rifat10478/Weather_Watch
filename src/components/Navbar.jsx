import { MapPin, Wind } from 'lucide-react'
import { useLocalStorage } from '../hooks/useLocalStorage'

export function Navbar({ unit, onUnitToggle }) {
  const [favorites] = useLocalStorage('weather_favorites', [])

  return (
    <nav className="flex items-center justify-between flex-wrap gap-3">
      <div className="flex items-center gap-2 text-white font-bold text-xl">
        <Wind className="text-yellow-300" size={28} />
        <span>Weather Watch</span>
      </div>
      <div className="flex items-center gap-3">
        <button
          onClick={onUnitToggle}
          className="px-3 py-1.5 rounded-full bg-white/20 hover:bg-white/30 text-sm font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
          aria-label={`Switch temperature unit, currently ${unit === 'metric' ? 'Celsius' : 'Fahrenheit'}`}
        >
          {unit === 'metric' ? '°C' : '°F'}
        </button>
        {favorites.length > 0 && (
          <span className="text-xs bg-white/20 rounded-full px-2 py-0.5" aria-label={`${favorites.length} favorite cities`}>
            ★ {favorites.length}
          </span>
        )}
      </div>
    </nav>
  )
}