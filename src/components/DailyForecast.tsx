import { useState } from "react";
import { DailyForecast } from "../api/weatherApi";
import { ForecastCard } from "./ForecastCard";
import { HourlyDetails } from "./HourlyDetails";
import "./DailyForecast.css";

export interface DailyForecastProps {
  forecasts: DailyForecast[];
  cityName: string;
}

export const DailyForecastComponent: React.FC<DailyForecastProps> = ({
  forecasts,
  cityName,
}) => {
  const [selectedDay, setSelectedDay] = useState<DailyForecast | null>(null);
  const [showHourly, setShowHourly] = useState(false);

  if (!forecasts || forecasts.length === 0) {
    return <div className="forecast-container">No forecast data available</div>;
  }

  const handleSelectDay = (forecast: DailyForecast): void => {
    setSelectedDay(forecast);
    setShowHourly(true);
  };

  return (
    <div className="forecast-container">
      <div className="forecast-header">
        <h2>5-Day Forecast{cityName ? ` for ${cityName}` : ""}</h2>
      </div>
      <div className="forecast-grid">
        {forecasts.map((forecast, idx) => (
          <ForecastCard
            key={idx}
            forecast={forecast}
            onClick={() => handleSelectDay(forecast)}
            isSelected={selectedDay === forecast}
          />
        ))}
      </div>
      {showHourly && selectedDay && (
        <HourlyDetails
          dailyForecasts={selectedDay.forecasts}
          timezoneOffsetSeconds={selectedDay.timezoneOffsetSeconds}
          onClose={() => setShowHourly(false)}
        />
      )}
    </div>
  );
};
