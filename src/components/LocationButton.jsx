import { MapPin } from 'lucide-react'

export function LocationButton({ onClick, loading }) {
  return (
    <button
      onClick={onClick}
      disabled={loading}
      className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-white/20 hover:bg-white/30 text-sm font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70 disabled:opacity-60"
      aria-label="Use current location"
    >
      <MapPin size={18} />
      {loading ? 'Detecting…' : 'Use My Location'}
    </button>
  )
}