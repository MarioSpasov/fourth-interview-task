import { ForecastItem } from "../api/weatherApi";
import "./HourlyDetails.css";

export interface HourlyDetailsProps {
  dailyForecasts: ForecastItem[];
  onClose: () => void;
}

export const HourlyDetails: React.FC<HourlyDetailsProps> = ({
  dailyForecasts,
  onClose,
}) => {
  const getWeatherIcon = (iconCode: string): string => {
    return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  };

  return (
    <div className="hourly-details-modal">
      <div className="modal-content">
        <div className="modal-header">
          <h2>Hourly Forecast</h2>
          <button className="close-button" onClick={onClose}>
            ✕
          </button>
        </div>
        <div className="hourly-list">
          {dailyForecasts.map((forecast, idx) => {
            const date = new Date(forecast.dt * 1000);
            const time = date.toLocaleTimeString("en-US", {
              hour: "2-digit",
              minute: "2-digit",
              hour12: true,
            });

            return (
              <div key={idx} className="hourly-item">
                <div className="time">{time}</div>
                <img
                  src={getWeatherIcon(forecast.weather[0].icon)}
                  alt={forecast.weather[0].main}
                  className="small-icon"
                />
                <div className="details">
                  <span className="temp">
                    {Math.round(forecast.main.temp)}°C
                  </span>
                  <span className="condition">{forecast.weather[0].main}</span>
                  <span className="humidity">💧 {forecast.main.humidity}%</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
