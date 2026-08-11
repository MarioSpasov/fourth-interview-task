import axios from "axios";

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;
const BASE_URL = "https://api.openweathermap.org/data/2.5/forecast";

export const fetchWeatherByCoords = async (lat, lon) => {
  try {
    const response = await axios.get(BASE_URL, {
      params: {
        lat,
        lon,
        appid: API_KEY,
        units: "metric",
      },
    });
    return response.data;
  } catch (error) {
    throw new Error(`Failed to fetch weather: ${error.message}`);
  }
};

export const fetchWeatherByCity = async (city) => {
  try {
    const response = await axios.get(BASE_URL, {
      params: {
        q: city,
        appid: API_KEY,
        units: "metric",
      },
    });
    return response.data;
  } catch (error) {
    throw new Error(`Failed to fetch weather for city: ${error.message}`);
  }
};

export const groupForecastByDay = (forecastList) => {
  const grouped = {};

  forecastList.forEach((item) => {
    const date = new Date(item.dt * 1000);
    const day = date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    });

    if (!grouped[day]) {
      grouped[day] = [];
    }
    grouped[day].push(item);
  });

  return grouped;
};

export const getDailyForecast = (forecastList) => {
  const grouped = groupForecastByDay(forecastList);

  return Object.entries(grouped)
    .slice(0, 5)
    .map(([day, forecasts]) => {
      const temps = forecasts.map((f) => f.main.temp);
      const minTemp = Math.min(...temps);
      const maxTemp = Math.max(...temps);

      // Get most common weather description
      const descriptions = forecasts.map((f) => f.weather[0].main);
      const mostCommon = descriptions
        .sort(
          (a, b) =>
            descriptions.filter((x) => x === a).length -
            descriptions.filter((x) => x === b).length,
        )
        .pop();

      return {
        date: day,
        minTemp,
        maxTemp,
        description: mostCommon,
        forecasts,
        icon: forecasts[0].weather[0].icon,
      };
    });
};
