import { useQuery } from '@tanstack/react-query'
import { getWeatherByCity, getWeatherByCoordinates, getForecastByCity, getForecastByCoordinates } from '../services/weatherService'

export function useWeatherByCity(city, unit = 'metric', enabled = true) {
  return useQuery({
    queryKey: ['weather', 'city', city, unit],
    queryFn: () => getWeatherByCity(city, unit),
    enabled: enabled && !!city,
    retry: 1,
  })
}

export function useWeatherByCoordinates(lat, lon, unit = 'metric', enabled = true) {
  return useQuery({
    queryKey: ['weather', 'coords', lat, lon, unit],
    queryFn: () => getWeatherByCoordinates(lat, lon, unit),
    enabled: enabled && !!lat && !!lon,
    retry: 1,
  })
}

export function useForecastByCity(city, unit = 'metric', enabled = true) {
  return useQuery({
    queryKey: ['forecast', 'city', city, unit],
    queryFn: () => getForecastByCity(city, unit),
    enabled: enabled && !!city,
    retry: 1,
  })
}

export function useForecastByCoordinates(lat, lon, unit = 'metric', enabled = true) {
  return useQuery({
    queryKey: ['forecast', 'coords', lat, lon, unit],
    queryFn: () => getForecastByCoordinates(lat, lon, unit),
    enabled: enabled && !!lat && !!lon,
    retry: 1,
  })
}