import { describe, it, expect } from "vitest";
import {
  groupForecastByDay,
  getDailyForecast,
  ForecastItem,
} from "../api/weatherApi";

const mockForecastData: ForecastItem[] = [
  {
    dt: 1692835200,
    main: {
      temp: 25,
      feels_like: 24,
      temp_min: 23,
      temp_max: 27,
      pressure: 1013,
      humidity: 60,
    },
    weather: [
      { id: 800, main: "Clear", description: "clear sky", icon: "01d" },
    ],
    clouds: { all: 10 },
    wind: { speed: 5, deg: 180 },
    visibility: 10000,
    pop: 0,
    sys: { pod: "d" },
  },
  {
    dt: 1692838800,
    main: {
      temp: 26,
      feels_like: 25,
      temp_min: 24,
      temp_max: 28,
      pressure: 1013,
      humidity: 55,
    },
    weather: [
      { id: 800, main: "Clear", description: "clear sky", icon: "01d" },
    ],
    clouds: { all: 5 },
    wind: { speed: 6, deg: 170 },
    visibility: 10000,
    pop: 0,
    sys: { pod: "d" },
  },
  {
    dt: 1692921600,
    main: {
      temp: 24,
      feels_like: 23,
      temp_min: 22,
      temp_max: 26,
      pressure: 1012,
      humidity: 65,
    },
    weather: [
      { id: 801, main: "Cloudy", description: "few clouds", icon: "02d" },
    ],
    clouds: { all: 20 },
    wind: { speed: 4, deg: 160 },
    visibility: 10000,
    pop: 0.1,
    sys: { pod: "d" },
  },
  {
    dt: 1692925200,
    main: {
      temp: 23,
      feels_like: 22,
      temp_min: 21,
      temp_max: 25,
      pressure: 1012,
      humidity: 70,
    },
    weather: [
      { id: 801, main: "Cloudy", description: "few clouds", icon: "02d" },
    ],
    clouds: { all: 25 },
    wind: { speed: 3, deg: 150 },
    visibility: 10000,
    pop: 0.1,
    sys: { pod: "d" },
  },
];

describe("weatherApi utilities", () => {
  describe("groupForecastByDay", () => {
    it("should group forecasts by day", () => {
      const grouped = groupForecastByDay(mockForecastData);
      expect(Object.keys(grouped).length).toBe(2);
      expect(grouped["08/24/2023"].length).toBe(2);
      expect(grouped["08/25/2023"].length).toBe(2);
    });

    it("should handle empty forecast list", () => {
      const grouped = groupForecastByDay([]);
      expect(Object.keys(grouped).length).toBe(0);
    });
  });

  describe("getDailyForecast", () => {
    it("should create daily forecast objects with min/max temps", () => {
      const daily = getDailyForecast(mockForecastData);
      expect(daily.length).toBeGreaterThan(0);

      const firstDay = daily[0];
      expect(firstDay).toHaveProperty("date");
      expect(firstDay).toHaveProperty("minTemp");
      expect(firstDay).toHaveProperty("maxTemp");
      expect(firstDay).toHaveProperty("description");
      expect(firstDay).toHaveProperty("forecasts");
      expect(firstDay).toHaveProperty("icon");
    });

    it("should calculate correct min and max temps", () => {
      const daily = getDailyForecast(mockForecastData);
      const firstDay = daily[0];

      expect(firstDay.minTemp).toBe(25);
      expect(firstDay.maxTemp).toBe(26);
    });

    it("should return max 5 days", () => {
      const manyDays: ForecastItem[] = [];
      for (let i = 0; i < 10; i++) {
        manyDays.push({
          dt: 1692835200 + i * 86400,
          main: {
            temp: 20 + i,
            feels_like: 19 + i,
            temp_min: 18 + i,
            temp_max: 22 + i,
            pressure: 1013,
            humidity: 60,
          },
          weather: [
            { id: 800, main: "Clear", description: "clear sky", icon: "01d" },
          ],
          clouds: { all: 10 },
          wind: { speed: 5, deg: 180 },
          visibility: 10000,
          pop: 0,
          sys: { pod: "d" },
        });
      }

      const daily = getDailyForecast(manyDays);
      expect(daily.length).toBeLessThanOrEqual(5);
    });

    it("respects timezone offset when grouping days", () => {
      // Create a forecast at UTC 2023-08-24 23:00 which should become 08/25 with +2h offset
      const dtLateUtc = Date.UTC(2023, 7, 24, 23, 0, 0) / 1000;

      const tzForecasts: ForecastItem[] = [
        {
          dt: dtLateUtc,
          main: {
            temp: 20,
            feels_like: 20,
            temp_min: 19,
            temp_max: 21,
            pressure: 1010,
            humidity: 50,
          },
          weather: [
            { id: 800, main: "Clear", description: "clear sky", icon: "01d" },
          ],
          clouds: { all: 0 },
          wind: { speed: 3, deg: 180 },
          visibility: 10000,
          pop: 0,
          sys: { pod: "d" },
        },
      ];

      const daily = getDailyForecast(tzForecasts, 2 * 3600); // +2 hours
      expect(daily.length).toBe(1);
      expect(daily[0].date).toBe("08/25/2023");
    });
  });
});
