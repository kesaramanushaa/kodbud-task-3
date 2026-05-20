import { useState } from "react";
import "./App.css";

const API_KEY = "0ec99b603f16554871e02f53c4dfb3e9";

const weatherIcons = {
  Clear:"☀️", Clouds:"☁️", Rain:"🌧️",
  Drizzle:"🌦️", Thunderstorm:"⛈️", Snow:"❄️", Mist:"🌫️", Haze:"🌫️"
};

export default function App() {
  const [city, setCity]       = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState("");

  const fetchWeather = async () => {
    if (!city.trim()) return;
    setLoading(true); setError(""); setWeather(null);
    try {
      const res  = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`);
      if (!res.ok) throw new Error("City not found");
      const data = await res.json();
      setWeather(data);
    } catch {
      setError("❌ City not found. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <div className="weather-card">
        <h1>🌤️ Weather App</h1>
        <p className="subtitle">Enter any city to get live weather</p>

        <div className="search-box">
          <input value={city} onChange={e => setCity(e.target.value)}
            onKeyDown={e => e.key === "Enter" && fetchWeather()} placeholder="Enter city name..." />
          <button onClick={fetchWeather} disabled={loading}>{loading ? "..." : "Search"}</button>
        </div>

        {error && <div className="error-msg">{error}</div>}
        {loading && <div className="loading">🔄 Fetching weather data...</div>}

        {weather && (
          <div className="weather-result">
            <div className="weather-icon">{weatherIcons[weather.weather[0].main] || "🌡️"}</div>
            <h2>{weather.name}, {weather.sys.country}</h2>
            <div className="temp">{Math.round(weather.main.temp)}°C</div>
            <div className="description">
              {weather.weather[0].description.charAt(0).toUpperCase() + weather.weather[0].description.slice(1)}
            </div>
            <div className="details-grid">
              {[["🌡️ Feels Like", `${Math.round(weather.main.feels_like)}°C`],
                ["💧 Humidity",   `${weather.main.humidity}%`],
                ["💨 Wind",       `${weather.wind.speed} m/s`],
                ["📊 Pressure",   `${weather.main.pressure} hPa`],
                ["👁️ Visibility", `${(weather.visibility/1000).toFixed(1)} km`],
                ["☁️ Clouds",     `${weather.clouds.all}%`],
              ].map(([l, v]) => (
                <div key={l} className="detail-card">
                  <span className="detail-label">{l}</span>
                  <span className="detail-val">{v}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {!weather && !loading && !error && (
          <div className="placeholder">
            <div style={{ fontSize:"5rem" }}>🌍</div>
            <p>Search for a city to see the weather</p>
          </div>
        )}
      </div>
    </div>
  );
}