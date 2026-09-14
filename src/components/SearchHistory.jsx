import { Clock, X } from 'lucide-react'
import { useLocalStorage } from '../hooks/useLocalStorage'

export function SearchHistory({ onSelect, onClear }) {
  const [history, setHistory] = useLocalStorage('weather_history', [])

  if (!history.length) {
    return (
      <div className="bg-white/20 dark:bg-slate-800/50 rounded-2xl p-5 shadow-md">
        <p className="text-white/80 text-sm text-center py-2">No search history yet.</p>
      </div>
    )
  }

  function removeFromHistory(city) {
    setHistory((prev) => prev.filter((c) => c !== city))
  }

  function clearHistory() {
    setHistory([])
    if (onClear) onClear()
  }

  return (
    <div className="bg-white/20 dark:bg-slate-800/50 rounded-2xl p-5 shadow-md">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-white dark:text-white font-semibold text-lg">Recent Searches</h3>
        <button
          onClick={clearHistory}
          className="inline-flex items-center gap-1 px-2 py-1 text-xs text-white/70 hover:text-white transition focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
          aria-label="Clear search history"
        >
          <X size={14} />
          Clear
        </button>
      </div>
      <div className="space-y-2" role="list">
        {history.map((city) => (
          <div key={city} className="flex items-center justify-between bg-white/10 rounded-lg p-2">
            <button
              onClick={() => onSelect(city)}
              className="flex items-center gap-2 flex-1 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
            >
              <Clock size={16} className="text-white/60" />
              <span className="text-white dark:text-white text-sm">{city}</span>
            </button>
            <button
              onClick={() => removeFromHistory(city)}
              className="p-1 text-white/60 hover:text-white transition focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
              aria-label={`Remove ${city} from history`}
            >
              <X size={14} />
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}