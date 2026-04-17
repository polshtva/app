import { useState, useEffect } from "react";
import "./index.css";
import Study from "./study";
import Timer from "./Timer";

const KEY = "a7813b71693040478ab134623251712";

function App() {
  const [city, setCity] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [cords, setCords] = useState(null);

  useEffect(() => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        console.log(position);
        const { latitude, longitude } = position.coords;
        setCords({ latitude, longitude });
      },
      (err) => {
        console.log("Geolocation error: " + err.message);
        setError(err.message); // Сохраняем только сообщение об ошибке, а не объект
      },
    );
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    const signal = controller.signal;
    console.log(controller);

    if (!city.trim() && !cords) {
      setWeatherData(null);
      setError(null);
      return;
    }

    async function getData() {
      setLoading(true);
      setError(null);

      try {
        const query = city.trim()
          ? city
          : `${cords?.latitude}, ${cords?.longitude}`;

        if (!query) {
          setLoading(false);
          return;
        }

        const res = await fetch(
          `https://api.weatherapi.com/v1/current.json?key=${KEY}&q=${query}&lang=ru`,
          { signal },
        );

        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }

        const data = await res.json();

        if (data.error) {
          setError(data.error.message);
          setWeatherData(null);
        } else {
          setWeatherData(data);
        }
      } catch (e) {
        setError(e.message); // Сохраняем только сообщение об ошибке
        setWeatherData(null);
      } finally {
        setLoading(false);
      }
    }

    getData();

    return () => controller.abort();
  }, [city, cords]);

  function renderError() {
    return <p className="error-message">{error}</p>;
  }

  function renderLoading() {
    return <p className="loading-message">Loading ...</p>;
  }

  function renderWeather() {
    if (!weatherData) return null;

    return (
      <div className="weather-card">
        <h2>
          {`${weatherData.location?.name || "Unknown"}, ${weatherData.location?.country || "Unknown"}`}
        </h2>
        <img
          src={`https:${weatherData.current?.condition?.icon}`}
          alt="icon"
          className="weather-icon"
        />
        <p className="temperature">
          {Math.round(weatherData.current?.temp_c || 0)}°C
        </p>
        <p className="condition">{weatherData.current?.condition?.text}</p>
        <div className="weather-details">
          <p>Humidity: {weatherData.current?.humidity}%</p>
          <p>Wind: {weatherData.current?.wind_kph} km/h</p>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <div className="widget-container">
        <div className="weather-card-container">
          <h1 className="app-title">Weather Widget</h1>
          <div className="search-container">
            <input
              type="text"
              placeholder="Enter city name"
              className="search-input"
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />
          </div>
        </div>
        {error && renderError()}
        {loading && renderLoading()}
        {!loading && !error && weatherData && renderWeather()}
        {!loading && !error && !weatherData && !city && (
          <p className="info-message">
            Enter a city name or allow location access
          </p>
        )}
      </div>
    </div>
  );
}

export default App;
