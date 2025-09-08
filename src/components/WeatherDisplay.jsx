import React from "react";

export default function WeatherDisplay({ weather, loading, error }) {
  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;
  if (!weather) return <p>No data yet</p>;

  return (
    <div className="weather-display">
      <h2>
        {weather.name}, {weather.sys.country}
      </h2>
      <p>Temperature: {weather.main.temp}°</p>
      <p>Feels like: {weather.main.feels_like}°</p>
      <p>Humidity: {weather.main.humidity}%</p>
      <p>Condition: {weather.weather[0].description}</p>
    </div>
  );
}
