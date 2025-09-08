import React, { useState, useEffect } from "react";
import WeatherSearch from "./components/WeatherSearch";
import WeatherDisplay from "./components/WeatherDisplay";
import { UnitProvider, useUnit } from "./context/UnitContext";
import "./App.css";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

function WeatherApp() {
  const { unit, toggleUnit } = useUnit();
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchWeather = async (query) => {
    if (!query) return;
    try {
      setLoading(true);
      setError("");
      setWeather(null);

      const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
        query
      )}&units=${unit}&appid=${API_KEY}`;

      const res = await fetch(url);
      const data = await res.json();

      if (data.cod !== 200) throw new Error(data.message || "City not found");

      setWeather(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchWeatherByCoords = async (lat, lon) => {
    try {
      setLoading(true);
      setError("");
      setWeather(null);

      const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=${unit}&appid=${API_KEY}`;
      const res = await fetch(url);
      const data = await res.json();

      if (data.cod !== 200)
        throw new Error(data.message || "Unable to fetch location weather");

      setWeather(data);
    } catch (err) {
      setError(err.message || "Failed to get location weather");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords;
          fetchWeatherByCoords(latitude, longitude);
        },
        () => setError("Location access denied")
      );
    }
  }, [unit]);

  return (
    <div className="app">
      <h1>🌦 Weather App</h1>
      <button onClick={toggleUnit}>
        Switch to {unit === "metric" ? "Fahrenheit" : "Celsius"}
      </button>
      <WeatherSearch onSearch={fetchWeather} />
      <WeatherDisplay weather={weather} loading={loading} error={error} />
    </div>
  );
}

export default function App() {
  return (
    <UnitProvider>
      <WeatherApp />
    </UnitProvider>
  );
}




