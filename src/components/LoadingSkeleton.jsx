import { Loader2 } from 'lucide-react'

export function LoadingSkeleton() {
  return (
    <div className="w-full max-w-5xl mx-auto p-4 space-y-6 animate-pulse">
      <div className="flex items-center gap-4">
        <div className="h-10 w-64 bg-white/20 rounded-lg" />
        <div className="h-10 w-20 bg-white/20 rounded-lg" />
      </div>
      <div className="h-48 bg-white/20 rounded-2xl" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="h-40 bg-white/20 rounded-2xl" />
        <div className="h-40 bg-white/20 rounded-2xl" />
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[1,2,3,4].map((i) => (
          <div key={i} className="h-28 bg-white/20 rounded-xl" />
        ))}
      </div>
      <div className="flex items-center gap-2 text-white/60">
        <Loader2 className="animate-spin" size={20} />
        <span>Loading weather data…</span>
      </div>
    </div>
  )
}