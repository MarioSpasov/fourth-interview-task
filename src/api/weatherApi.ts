import axios, { AxiosError } from "axios";

// Type definitions for OpenWeatherMap API responses
export interface WeatherMain {
  temp: number;
  feels_like: number;
  temp_min: number;
  temp_max: number;
  pressure: number;
  humidity: number;
}

export interface WeatherDescription {
  id: number;
  main: string;
  description: string;
  icon: string;
}

export interface ForecastItem {
  dt: number;
  main: WeatherMain;
  weather: WeatherDescription[];
  clouds: { all: number };
  wind: { speed: number; deg: number };
  visibility: number;
  pop: number;
  sys: { pod: string };
  rain?: { "3h": number };
}

export interface City {
  id: number;
  name: string;
  coord: { lat: number; lon: number };
  country: string;
  population: number;
  timezone: number;
  sunrise: number;
  sunset: number;
}

export interface WeatherResponse {
  cod: string;
  message: number;
  cnt: number;
  list: ForecastItem[];
  city: City;
}

export interface DailyForecast {
  date: string;
  minTemp: number;
  maxTemp: number;
  description: string;
  forecasts: ForecastItem[];
  icon: string;
}

export interface GroupedForecasts {
  [date: string]: ForecastItem[];
}

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;
const BASE_URL = "https://api.openweathermap.org/data/2.5/forecast";

export const fetchWeatherByCoords = async (
  lat: number,
  lon: number,
): Promise<WeatherResponse> => {
  try {
    const response = await axios.get<WeatherResponse>(BASE_URL, {
      params: {
        lat,
        lon,
        appid: API_KEY,
        units: "metric",
      },
    });
    return response.data;
  } catch (error) {
    const axiosError = error as AxiosError;
    throw new Error(`Failed to fetch weather: ${axiosError.message}`);
  }
};

export const fetchWeatherByCity = async (
  city: string,
): Promise<WeatherResponse> => {
  try {
    const response = await axios.get<WeatherResponse>(BASE_URL, {
      params: {
        q: city,
        appid: API_KEY,
        units: "metric",
      },
    });
    return response.data;
  } catch (error) {
    const axiosError = error as AxiosError;
    throw new Error(`Failed to fetch weather for city: ${axiosError.message}`);
  }
};

export const groupForecastByDay = (
  forecastList: ForecastItem[],
): GroupedForecasts => {
  const grouped: GroupedForecasts = {};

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

export const getDailyForecast = (
  forecastList: ForecastItem[],
): DailyForecast[] => {
  const grouped = groupForecastByDay(forecastList);

  return Object.entries(grouped)
    .slice(0, 5)
    .map(([day, forecasts]) => {
      const temps = forecasts.map((f) => f.main.temp);
      const minTemp = Math.min(...temps);
      const maxTemp = Math.max(...temps);

      // Get most common weather description
      const descriptions = forecasts.map((f) => f.weather[0].main);
      const mostCommon =
        descriptions
          .sort(
            (a, b) =>
              descriptions.filter((x) => x === a).length -
              descriptions.filter((x) => x === b).length,
          )
          .pop() || "Unknown";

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
