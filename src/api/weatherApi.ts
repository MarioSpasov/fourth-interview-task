import axios, { AxiosError } from "axios";

// Type definitions for OpenWeatherMap API responses
export interface WeatherMain {
  temp: number;
  feels_like: number;
  temp_min: number;
  temp_max: number;
  pressure: number;
  humidity: number;
  sea_level?: number;
  grnd_level?: number;
  temp_kf?: number;
}

export interface WeatherDescription {
  id: number;
  main: string;
  description: string;
  icon: string;
}

export interface ForecastItem {
  dt: number;
  dt_txt?: string;
  main: WeatherMain;
  weather: WeatherDescription[];
  clouds: { all: number };
  wind: { speed: number; deg: number; gust?: number };
  visibility: number;
  pop: number;
  sys: { pod: string };
  rain?: { "1h"?: number; "3h"?: number };
  snow?: { "1h"?: number; "3h"?: number };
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
  cod: string | number;
  message: number | string;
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
  timezoneOffsetSeconds?: number;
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
    const status = axiosError.response?.status;
    const data = axiosError.response?.data as any;
    const apiMsg = data?.message || data?.cod || undefined;
    throw new Error(
      `Failed to fetch weather${status ? ` (HTTP ${status})` : ""}: ${
        apiMsg || axiosError.message
      }`,
    );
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
    const status = axiosError.response?.status;
    const data = axiosError.response?.data as any;
    const apiMsg = data?.message || data?.cod || undefined;
    throw new Error(
      `Failed to fetch weather for city${status ? ` (HTTP ${status})` : ""}: ${
        apiMsg || axiosError.message
      }`,
    );
  }
};

export const groupForecastByDay = (
  forecastList: ForecastItem[],
  timezoneOffsetSeconds = 0, // seconds offset from UTC provided by API in `city.timezone`
): GroupedForecasts => {
  const grouped: GroupedForecasts = {};

  forecastList.forEach((item) => {
    // Apply city's timezone offset when converting dt to local date
    const localTs = (item.dt + timezoneOffsetSeconds) * 1000;
    const date = new Date(localTs);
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
  timezoneOffsetSeconds = 0,
): DailyForecast[] => {
  const grouped = groupForecastByDay(forecastList, timezoneOffsetSeconds);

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
        timezoneOffsetSeconds,
      };
    });
};
