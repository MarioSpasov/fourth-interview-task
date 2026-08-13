import { DailyForecast } from "../api/weatherApi";
import "./ForecastCard.css";

export interface ForecastCardProps {
  forecast: DailyForecast;
  onClick: () => void;
  isSelected: boolean;
}

export const ForecastCard: React.FC<ForecastCardProps> = ({
  forecast,
  onClick,
  isSelected,
}) => {
  const getWeatherIcon = (iconCode: string): string => {
    return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  };

  const maxPopPercent = Math.round(
    Math.max(...forecast.forecasts.map((f) => f.pop || 0)) * 100,
  );

  return (
    <div
      className={`forecast-card ${isSelected ? "selected" : ""}`}
      onClick={onClick}
    >
      <h3>{forecast.date}</h3>
      <img
        src={getWeatherIcon(forecast.icon)}
        alt={forecast.description}
        className="weather-icon"
      />
      <p className="description">{forecast.description}</p>
      <div className="temperature">
        <span className="max">{Math.round(forecast.maxTemp)}°</span>
        <span className="min">{Math.round(forecast.minTemp)}°</span>
      </div>
      {maxPopPercent > 0 && (
        <div className="pop-badge">🌧 {maxPopPercent}%</div>
      )}
    </div>
  );
};
