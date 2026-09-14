export function formatTemperature(value, unit = 'C') {
  if (value === null || value === undefined || Number.isNaN(value)) {
    return '—'
  }
  const rounded = Math.round(value)
  return `${rounded}°${unit}`
}

export function formatFeelsLike(value, unit = 'C') {
  if (value === null || value === undefined || Number.isNaN(value)) {
    return '—'
  }
  return `Feels like ${Math.round(value)}°${unit}`
}

export function celsiusToFahrenheit(c) {
  return (c * 9) / 5 + 32
}

export function convertTemperature(value, fromUnit, toUnit) {
  if (value === null || value === undefined || Number.isNaN(value)) return value
  if (fromUnit === toUnit) return value
  if (fromUnit === 'C' && toUnit === 'F') return celsiusToFahrenheit(value)
  if (fromUnit === 'F' && toUnit === 'C') return (value - 32) * 5 / 9
  return value
}