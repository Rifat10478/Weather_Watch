export function formatTime(timestamp) {
  if (!timestamp) return '--:--'
  const date = new Date(timestamp * 1000)
  return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false })
}

export function formatDate(timestamp) {
  if (!timestamp) return '—'
  const date = new Date(timestamp * 1000)
  return date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })
}

export function formatShortDate(timestamp) {
  if (!timestamp) return '—'
  const date = new Date(timestamp * 1000)
  return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
}

export function isToday(timestamp) {
  if (!timestamp) return false
  const today = new Date()
  const date = new Date(timestamp * 1000)
  return (
    date.getDate() === today.getDate() &&
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear()
  )
}