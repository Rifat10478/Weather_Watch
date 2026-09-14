import { useMemo } from 'react'
import {
  Sun, Cloud, CloudRain, CloudSnow, CloudLightning,
  CloudFog, Wind, Droplets, Thermometer, Eye, Gauge, Sunrise, Sunset,
  Navigation, Compass, Clock, Search, Star, Trash2, X,
  Loader2, AlertTriangle, Info, MapPin, ChevronsLeft, ChevronsRight,
} from 'lucide-react'

const iconMap = {
  Clear: Sun,
  Clouds: Cloud,
  Rain: CloudRain,
  Drizzle: CloudRain,
  Thunderstorm: CloudLightning,
  Snow: CloudSnow,
  Mist: CloudFog,
  Fog: CloudFog,
  Haze: CloudFog,
  Smoke: CloudFog,
  Dust: CloudFog,
  Sand: CloudFog,
  Ash: CloudFog,
  Squall: Wind,
  Tornado: Wind,
}

export function WeatherIcon({ conditionMain, size = 48, className = '' }) {
  const Icon = useMemo(() => iconMap[conditionMain] || Cloud, [conditionMain])
  return <Icon size={size} className={className} />
}

export {
  Sun, Cloud, CloudRain, CloudSnow, CloudLightning,
  CloudFog, Wind, Droplets, Thermometer, Eye, Gauge, Sunrise, Sunset,
  Navigation, Compass, Clock, Search, Star, Trash2, X,
  Loader2, AlertTriangle, Info, MapPin, ChevronsLeft, ChevronsRight,
}