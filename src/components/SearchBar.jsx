import { useState, useRef } from 'react'
import { Search } from 'lucide-react'

export function SearchBar({ onSearch, loading }) {
  const [input, setInput] = useState('')
  const inputRef = useRef(null)

  function handleSubmit(e) {
    e.preventDefault()
    const value = input.trim()
    if (!value) return
    onSearch(value)
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 w-full max-w-xl mx-auto">
      <label htmlFor="weather-search" className="sr-only">Search city</label>
      <input
        id="weather-search"
        ref={inputRef}
        type="search"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Search city…"
        className="flex-1 px-4 py-3 rounded-xl border border-white/40 bg-white/10 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-white/60 backdrop-blur-sm"
        disabled={loading}
      />
      <button
        type="submit"
        disabled={loading || !input.trim()}
        className="px-4 py-3 rounded-xl bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
        aria-label="Search"
      >
        <Search size={20} />
      </button>
    </form>
  )
}