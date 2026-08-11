import { describe, it, expect, vi, afterEach } from "vitest";
import { groupForecastByDay, getDailyForecast } from "../api/weatherApi";

const mockForecastData = [
  {
    dt: 1692835200, // 2023-08-24 12:00
    main: { temp: 25, humidity: 60 },
    weather: [{ main: "Clear", icon: "01d" }],
  },
  {
    dt: 1692838800, // 2023-08-24 13:00
    main: { temp: 26, humidity: 55 },
    weather: [{ main: "Clear", icon: "01d" }],
  },
  {
    dt: 1692921600, // 2023-08-25 12:00
    main: { temp: 24, humidity: 65 },
    weather: [{ main: "Cloudy", icon: "02d" }],
  },
  {
    dt: 1692925200, // 2023-08-25 13:00
    main: { temp: 23, humidity: 70 },
    weather: [{ main: "Cloudy", icon: "02d" }],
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
      const manyDays = [];
      for (let i = 0; i < 10; i++) {
        manyDays.push({
          dt: 1692835200 + i * 86400,
          main: { temp: 20 + i, humidity: 60 },
          weather: [{ main: "Clear", icon: "01d" }],
        });
      }

      const daily = getDailyForecast(manyDays);
      expect(daily.length).toBeLessThanOrEqual(5);
    });
  });
});
