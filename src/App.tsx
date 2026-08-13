import { useState, useEffect } from "react";
import { useGeolocation } from "./hooks/useGeolocation";
import {
  fetchWeatherByCoords,
  fetchWeatherByCity,
  getDailyForecast,
  DailyForecast,
} from "./api/weatherApi";
import { SearchBar } from "./components/SearchBar";
import { DailyForecastComponent } from "./components/DailyForecast";
import "./App.css";

function App(): JSX.Element {
  const { location, error: geoError, loading: geoLoading } = useGeolocation();
  const [forecast, setForecast] = useState<DailyForecast[] | null>(null);
  const [cityName, setCityName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load weather on geolocation success
  useEffect(() => {
    if (location && !forecast) {
      loadWeatherByLocation(location.latitude, location.longitude);
    }
  }, [location, forecast]);

  const loadWeatherByLocation = async (
    lat: number,
    lon: number,
  ): Promise<void> => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchWeatherByCoords(lat, lon);
      const dailyForecasts = getDailyForecast(
        data.list,
        data.city.timezone || 0,
      );
      setForecast(dailyForecasts);
      setCityName(data.city.name);
    } catch (err) {
      const _errorMessage =
        err instanceof Error ? err.message : "Unknown error";
      setError(_errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleCitySearch = async (city: string): Promise<void> => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchWeatherByCity(city);
      const dailyForecasts = getDailyForecast(
        data.list,
        data.city.timezone || 0,
      );
      setForecast(dailyForecasts);
      setCityName(data.city.name);
    } catch {
      const _errorMessage =
        'Unable to find weather for "' +
        city +
        '". Please check the spelling and try again.';
      setError(_errorMessage);
      setForecast(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Weather Forecast</h1>
        <p className="subtitle">5-Day Forecast</p>
      </header>

      <main className="app-main">
        <SearchBar onSearch={handleCitySearch} />

        {error && <div className="error-message">{error}</div>}
        {geoError && !forecast && (
          <div className="warning-message">Note: {geoError}</div>
        )}

        {geoLoading && !forecast && (
          <div className="loading">Getting your location...</div>
        )}
        {loading && <div className="loading">Loading weather data...</div>}

        {forecast && (
          <DailyForecastComponent forecasts={forecast} cityName={cityName} />
        )}

        {!forecast && !loading && !geoLoading && (
          <div className="info-message">
            Search for a city or enable geolocation to see the forecast
          </div>
        )}
      </main>

      <footer className="app-footer">
        <p>Weather data provided by OpenWeatherMap</p>
      </footer>
    </div>
  );
}

export default App;
