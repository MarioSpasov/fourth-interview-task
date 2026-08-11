import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { ForecastCard } from "../components/ForecastCard";

const mockForecast = {
  date: "08/24/2023",
  minTemp: 20,
  maxTemp: 28,
  description: "Clear",
  icon: "01d",
  forecasts: [],
};

describe("ForecastCard Component", () => {
  it("should render forecast data", () => {
    const mockOnClick = vi.fn();
    render(
      <ForecastCard
        forecast={mockForecast}
        onClick={mockOnClick}
        isSelected={false}
      />,
    );

    expect(screen.getByText("08/24/2023")).toBeInTheDocument();
    expect(screen.getByText("Clear")).toBeInTheDocument();
    expect(screen.getByText("28°")).toBeInTheDocument();
    expect(screen.getByText("20°")).toBeInTheDocument();
  });

  it("should call onClick when card is clicked", () => {
    const mockOnClick = vi.fn();
    render(
      <ForecastCard
        forecast={mockForecast}
        onClick={mockOnClick}
        isSelected={false}
      />,
    );

    const card = screen.getByText("08/24/2023").closest(".forecast-card");
    fireEvent.click(card);

    expect(mockOnClick).toHaveBeenCalled();
  });

  it("should have selected class when isSelected is true", () => {
    const mockOnClick = vi.fn();
    const { container } = render(
      <ForecastCard
        forecast={mockForecast}
        onClick={mockOnClick}
        isSelected={true}
      />,
    );

    const card = container.querySelector(".forecast-card");
    expect(card).toHaveClass("selected");
  });

  it("should render weather icon with correct source", () => {
    const mockOnClick = vi.fn();
    render(
      <ForecastCard
        forecast={mockForecast}
        onClick={mockOnClick}
        isSelected={false}
      />,
    );

    const icon = screen.getByAltText("Clear");
    expect(icon.src).toContain("01d");
  });

  it("should display min temp in blue and max temp in red (color classes)", () => {
    const mockOnClick = vi.fn();
    const { container } = render(
      <ForecastCard
        forecast={mockForecast}
        onClick={mockOnClick}
        isSelected={false}
      />,
    );

    const temperatures = container.querySelector(".temperature");
    expect(temperatures).toBeInTheDocument();
    expect(temperatures.querySelector(".max")).toHaveTextContent("28°");
    expect(temperatures.querySelector(".min")).toHaveTextContent("20°");
  });
});
