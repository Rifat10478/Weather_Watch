# 🌦️ Weather Watch

<p align="center">
  <b>A Modern, Responsive Weather Forecast Application</b>
  <br />
  Get real-time weather updates, hourly forecasts, and 7-day weather predictions.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black" />
  <img src="https://img.shields.io/badge/Vite-Fast%20Build-646CFF?logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/Tailwind%20CSS-Styling-06B6D4?logo=tailwindcss&logoColor=white" />
  <img src="https://img.shields.io/badge/React%20Query-Data%20Fetching-FF4154?logo=reactquery&logoColor=white" />
  <img src="https://img.shields.io/badge/API-OpenWeatherMap-orange?logo=cloud" />
  <img src="https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?logo=javascript&logoColor=black" />
</p>

---

## 📌 About The Project

**Weather Watch** is a modern and user-friendly weather web application built with React, Vite, and Tailwind CSS.

It allows users to search for weather information in different cities, detect their current location, and explore detailed weather forecasts through a clean and responsive interface.

The application provides current weather conditions, hourly forecasts, 7-day predictions, and detailed weather information to help users stay informed about changing weather conditions.

It also includes favorite cities, recent search history, and temperature unit switching, with user preferences saved locally using LocalStorage.

## ✨ Features

### 🌤️ Weather Information
- Real-time weather information for different cities.
- Current temperature and feels-like temperature.
- Weather conditions and descriptions.
- Detailed weather information.

### 🔍 Search & Location
- Search weather by city name.
- Search validation and error handling.
- Detect current location using the Browser Geolocation API.
- Location permission handling.

### ⏰ Weather Forecasts
- Hourly weather forecast (up to 24 hours).
- 7-day weather forecast cards.
- Weather condition icons.
- Sunrise and sunset information.

### 📊 Weather Details
- Humidity
- Wind Speed
- Atmospheric Pressure
- Visibility
- Sunrise
- Sunset

### ⭐ Personalization
- Celsius (°C) and Fahrenheit (°F) switching.
- Add and remove favorite cities.
- Quick access to favorite cities.
- Recent search history.
- Save preferences using LocalStorage.

### 🎨 User Experience
- Modern weather-based background gradients.
- Responsive mobile-first design.
- Loading skeletons.
- Friendly error messages.
- Empty states.
- Keyboard accessibility.
- Visible focus states.

## 🛠️ Tech Stack

### Frontend

| Technology | Purpose |
|---|---|
| React 18 | User Interface |
| Vite | Development & Build Tool |
| Tailwind CSS | Styling |
| JavaScript (ES6+) | Application Logic |
| Lucide React | Icons |

### Data Management & APIs

| Technology | Purpose |
|---|---|
| TanStack React Query | Data Fetching & Caching |
| OpenWeatherMap API | Weather Data |
| Browser Geolocation API | Current Location |
| LocalStorage | Local Data Persistence |

## 📸 Screenshots

Here are some previews of the Weather Watch application.

### 🏠 1. Homepage / Current Weather

<!-- Add your homepage screenshot here -->

![Homepage](screenshots/homepage.png)

### 🌡️ 2. Current Weather Details

<!-- Add your current weather screenshot here -->

![Current Weather](screenshots/current-weather.png)

### ⏰ 3. Hourly Forecast

<!-- Add your hourly forecast screenshot here -->

![Hourly Forecast](screenshots/hourly-forecast.png)

### 📅 4. 7-Day Forecast

<!-- Add your daily forecast screenshot here -->

![7-Day Forecast](screenshots/daily-forecast.png)

### 📊 5. Weather Details

<!-- Add your weather details screenshot here -->

![Weather Details](screenshots/weather-details.png)


> **Note:** Replace these placeholder images with actual screenshots from your application.

## 📂 Project Structure

```text
weather-watch/
│
├── public/
│
├── src/
│   ├── assets/
│   │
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
│   │
│   ├── hooks/
│   │   ├── useWeather.js
│   │   ├── useGeolocation.js
│   │   └── useLocalStorage.js
│   │
│   ├── services/
│   │   └── weatherService.js
│   │
│   ├── utils/
│   │   ├── weatherHelpers.js
│   │   ├── formatTemperature.js
│   │   └── formatDate.js
│   │
│   ├── pages/
│   │   └── Home.jsx
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── screenshots/
│   ├── homepage.png
│   ├── current-weather.png
│   ├── hourly-forecast.png
│   ├── daily-forecast.png
│   ├── weather-details.png
│   └── favorites-history.png
│
├── .env
├── .env.example
├── .gitignore
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
│
└── README.md
```

## ⚙️ Getting Started

Follow these steps to run the project locally.

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- Git
- OpenWeatherMap API Key

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL

cd weather-watch
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the root directory of the project.

Add your own OpenWeatherMap API key:

```env
VITE_WEATHER_API_KEY=your_api_key_here
```

**Important:** Never commit your actual API key to GitHub. Keep `.env` in your `.gitignore` file.

### 4. Start the Development Server

```bash
npm run dev
```

Open the application in your browser:

`http://localhost:5173`

## 🏗️ Production Build

To create an optimized production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## 🌐 API Provider

Weather data is provided by **OpenWeatherMap**.

- Website: https://openweathermap.org/
- API Documentation: https://openweathermap.org/api

The application uses OpenWeatherMap endpoints to retrieve current weather information and forecast data.

## ⚠️ Known Limitations

- UV Index is not currently available from the OpenWeatherMap 2.5 endpoints used by this application.
- Coordinates are used temporarily for location-based weather requests and are not persisted.
- Forecast information is normalized from the 3-hour interval API response.

## 🔮 Future Improvements

- 🌩️ Severe weather alerts and notifications.
- 🗺️ Interactive weather maps.
- 🌫️ Air quality and pollen information.
- 📲 Progressive Web App (PWA) support.
- 🌍 Multi-language support.
- 📡 Offline weather experience.

## 🎯 Project Goals

This project demonstrates practical frontend development skills, including:

- React component-based architecture.
- API integration and asynchronous data fetching.
- Server-state management using TanStack React Query.
- Browser Geolocation API integration.
- LocalStorage data persistence.
- Responsive UI development with Tailwind CSS.
- Error handling and loading states.
- Building modern web applications.

## 👨‍💻 Author

**MD. Islamul Haque Rifat**

Full-Stack Developer

- GitHub: [@Rifat10478](https://github.com/Rifat10478)
- LinkedIn: [MD. Islamul Haque Rifat](https://www.linkedin.com/in/mdislamulhaquerifat/)

---

<p align="center">
  ⭐ If you find this project useful, consider giving it a star!
  <br /><br />
  <b>Built with ❤️ by MD. Islamul Haque Rifat</b>
</p>
