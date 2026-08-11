import "./ForecastCard.css";

export const ForecastCard = ({ forecast, onClick, isSelected }) => {
  const getWeatherIcon = (iconCode) => {
    return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  };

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
    </div>
  );
};
