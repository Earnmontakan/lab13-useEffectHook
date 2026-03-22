import { useState, useEffect } from "react";

function WeatherApp() {
  const [city, setCity] = useState("Bangkok");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchWeather() {
      setLoading(true);
      try {
        // ใช้ Open-Meteo API (ฟรี ไม่ต้อง API key)
        const response = await fetch(
          `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`,
        );
        const data = await response.json();

        if (data.results?.length > 0) {
          const { latitude, longitude } = data.results[0];

          const weatherResponse = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code`,
          );
          const weatherData = await weatherResponse.json();
          setWeather(weatherData.current);
          setError(null);
        } else {
          setError("City not found");
          setWeather(null);
        }
      } catch (err) {
        setError(err.message);
        setWeather(null);
      } finally {
        setLoading(false);
      }
    }

    // Add a slight delay to debounce typing
    const timerId = setTimeout(() => {
      if (city.trim() !== "") {
        fetchWeather();
      }
    }, 500);

    return () => clearTimeout(timerId);
  }, [city]);

  return (
    <div
      style={{
        padding: "20px",
        border: "1px solid #ccc",
        borderRadius: "8px",
        maxWidth: "400px",
      }}
    >
      <h1>🌦️ Weather App</h1>

      <input
        type="text"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Enter city..."
        style={{
          padding: "8px",
          width: "100%",
          boxSizing: "border-box",
          marginBottom: "15px",
        }}
      />

      {loading && <p>⏳ Loading...</p>}
      {error && !loading && <p style={{ color: "red" }}>{error}</p>}

      {weather && !loading && !error && (
        <div
          style={{
            marginTop: "20px",
            fontSize: "20px",
            backgroundColor: "#e0f7fa",
            padding: "15px",
            borderRadius: "8px",
          }}
        >
          <h2 style={{ marginTop: 0 }}>📍 {city}</h2>
          <p>🌡️ Temperature: {weather.temperature_2m}°C</p>
          <p>🌤️ Weather Code: {weather.weather_code}</p>
        </div>
      )}
    </div>
  );
}

export default WeatherApp;
