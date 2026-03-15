import React, { useState } from "react";
import axios from "axios";
import "./App.css";

import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import ErrorBox from "./components/ErrorBox";
import WeatherCard from "./components/WeatherCard";
import { getGradient } from "./utils/weatherHelpers";

const API_KEY = "a3467d9fb329f6260a9d64631b77f93a";

export default function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const getWeather = async () => {
    if (city.trim() === "") return;
    setLoading(true);
    setError("");
    setWeather(null);
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city},IN&appid=${API_KEY}&units=metric`;
    try {
      const response = await axios.get(url);
      setWeather(response.data);
    } catch {
      setError("City not found. Please try another city.");
    } finally {
      setLoading(false);
    }
  };

  const gradientClass = weather
    ? getGradient(weather.weather[0]?.main)
    : "gradient-default";

  return (
    <div className={`app-wrapper ${gradientClass}`}>
      <div className="app-card">
        <Header />
        <SearchBar
          city={city}
          setCity={setCity}
          onSearch={getWeather}
          loading={loading}
        />
        <ErrorBox message={error} />
        <WeatherCard weather={weather} />
        <p className="footer-text">Powered by OpenWeatherMap</p>
      </div>
    </div>
  );
}