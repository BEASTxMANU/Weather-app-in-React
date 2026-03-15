import React from "react";
import { getWeatherIcon } from "../utils/weatherHelpers";

export default function WeatherCard({ weather }) {
  if (!weather) return null;

  const icon = getWeatherIcon(weather.weather[0]?.main);
  const visibility = weather.visibility
    ? (weather.visibility / 1000).toFixed(1) + " km"
    : "N/A";

  const stats = [
    { icon: "💧", value: `${weather.main.humidity}%`, label: "Humidity" },
    { icon: "💨", value: `${weather.wind.speed} m/s`, label: "Wind" },
    { icon: "🌡️", value: `${weather.main.pressure} hPa`, label: "Pressure" },
    { icon: "👁️", value: visibility, label: "Visibility" },
  ];

  return (
    <div className="weather-result">
      {/* City + Icon */}
      <div className="weather-top">
        <div className="weather-icon-big">{icon}</div>
        <div className="weather-city-info">
          <h2 className="city-name">{weather.name}</h2>
          <p className="weather-desc">{weather.weather[0].description}</p>
        </div>
      </div>

      {/* Temperature */}
      <div className="temp-display">
        <span className="temp-value">{Math.round(weather.main.temp)}</span>
        <span className="temp-unit">°C</span>
      </div>

      <div className="feels-like">
        Feels like {Math.round(weather.main.feels_like)}°C
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        {stats.map((stat) => (
          <div className="stat-card" key={stat.label}>
            <span className="stat-icon">{stat.icon}</span>
            <span className="stat-value">{stat.value}</span>
            <span className="stat-label">{stat.label}</span>
          </div>
        ))}
      </div>

      {/* Min / Max */}
      <div className="minmax-row">
        <span>🔻 Min: <strong>{Math.round(weather.main.temp_min)}°C</strong></span>
        <span>🔺 Max: <strong>{Math.round(weather.main.temp_max)}°C</strong></span>
      </div>
    </div>
  );
}
