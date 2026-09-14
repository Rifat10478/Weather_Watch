# Weather Watch

A modern, responsive weather web application built with React + Vite + Tailwind CSS. Features city search, current-location detection, current conditions, hourly and 7-day forecasts, weather details, °C/°F switching, favorite cities, and search history — all persisted in LocalStorage.

## Live Demo

<https://weather-watch-demo.vercel.app> *(replace with your deployed URL)*

## Tech Stack

- React 18 + Vite
- Tailwind CSS (utility-first styling)
- TanStack React Query (server-state management, caching, retries)
- OpenWeatherMap API (current weather + 5-day/3-hour forecast)
- Browser Geolocation API
- lucide-react icons

## Features

- 🔍 City search with validation and error feedback
- 📍 Current-location detection (with permission handling)
- 🌡️ Current temperature, feels-like, condition, and summary
- ⏰ Scrollable hourly forecast (up to 24 hours)
- 📅 7-day forecast cards
- 📊 Weather details: humidity, wind, pressure, visibility, sunrise/sunset
- °C / °F toggle with saved preference
- ⭐ Favorite cities (add/remove, click to load)
- 🕒 Recent search history
- 💾 LocalStorage persistence (unit, favorites, history)
- ⏳ Loading skeletons, friendly error states, empty states
- 🎨 Weather-aware background gradients
- ♿ Semantic HTML, keyboard support, visible focus states
- 📱 Mobile-first responsive layout

## Getting Started

```bash
npm install
npm run dev
```

Open <http://localhost:5173>.

## Environment Setup

Create a `.env` file in the project root:

```env
VITE_WEATHER_API_KEY=7d896515cb31c150944fbcca4d39a2e8
```

The API key is also embedded in `src/services/weatherService.js` for convenience. Never commit a `.env` file containing a real key — it is already in `.gitignore`.

## Production Build

```bash
npm run build
npm run preview
```

## Project Structure

```
weather-watch/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── SearchBar.jsx
│   │   ├── LocationButton.jsx
│   │   ├── CurrentWeather.jsx
│   │   ├── HourlyForecast.jsx
│   │   ├── DailyForecast.jsx
│   │   ├── WeatherDetails.jsx
│   │   ├── WeatherIcon.jsx
│   │   ├── FavoriteCities.jsx
│   │   ├── SearchHistory.jsx
│   │   ├── LoadingSkeleton.jsx
│   │   ├── ErrorMessage.jsx
│   │   └── EmptyState.jsx
│   ├── hooks/
│   │   ├── useWeather.js
│   │   ├── useGeolocation.js
│   │   └── useLocalStorage.js
│   ├── services/
│   │   └── weatherService.js
│   ├── utils/
│   │   ├── weatherHelpers.js
│   │   ├── formatTemperature.js
│   │   └── formatDate.js
│   ├── pages/
│   │   └── Home.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .env
├── .env.example
├── .gitignore
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## API Provider

Weather data is provided by [OpenWeatherMap](https://openweathermap.org/api).

## Known Limitations

- UV index is not available from the current OpenWeatherMap 2.5 endpoints used; the details card shows a placeholder.
- Coordinates are used transiently for location-based queries and are not persisted.
- Forecast data is normalized from the 3-hour interval API response.

## Future Improvements

- Weather alerts / severe-weather notifications
- Map integration
- Air quality / pollen information
- PWA offline shell
- Multi-language support