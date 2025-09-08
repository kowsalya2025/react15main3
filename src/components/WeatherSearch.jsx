import React, { useState } from "react";

const cities = [
  "New York,US",
  "London,GB",
  "Paris,FR",
  "Tokyo,JP",
  "Sydney,AU",
  "Chennai,IN",
  "Delhi,IN",
  "Mumbai,IN",
  "Berlin,DE",
  "Toronto,CA"
];

export default function WeatherSearch({ onSearch }) {
  const [city, setCity] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city) onSearch(city);
  };

  return (
    <form onSubmit={handleSubmit} className="weather-search">
      <select value={city} onChange={(e) => setCity(e.target.value)}>
        <option value="">-- Select City --</option>
        {cities.map((c, i) => (
          <option key={i} value={c}>
            {c}
          </option>
        ))}
      </select>
      <button type="submit">Get Weather</button>
    </form>
  );
}



