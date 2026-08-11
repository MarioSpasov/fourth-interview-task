import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { SearchBar } from "../components/SearchBar";

describe("SearchBar Component", () => {
  it("should render search input and button", () => {
    const mockOnSearch = vi.fn();
    render(<SearchBar onSearch={mockOnSearch} />);

    expect(
      screen.getByPlaceholderText("Search for a city..."),
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Search" })).toBeInTheDocument();
  });

  it("should call onSearch when form is submitted", () => {
    const mockOnSearch = vi.fn(() => Promise.resolve());
    render(<SearchBar onSearch={mockOnSearch} />);

    const input = screen.getByPlaceholderText(
      "Search for a city...",
    ) as HTMLInputElement;
    const button = screen.getByRole("button", { name: "Search" });

    fireEvent.change(input, { target: { value: "London" } });
    fireEvent.click(button);

    expect(mockOnSearch).toHaveBeenCalledWith("London");
  });

  it("should not call onSearch with empty input", () => {
    const mockOnSearch = vi.fn();
    render(<SearchBar onSearch={mockOnSearch} />);

    const button = screen.getByRole("button", { name: "Search" });
    fireEvent.click(button);

    expect(mockOnSearch).not.toHaveBeenCalled();
  });

  it("should clear input after successful search", async () => {
    const mockOnSearch = vi.fn(() => Promise.resolve());
    render(<SearchBar onSearch={mockOnSearch} />);

    const input = screen.getByPlaceholderText(
      "Search for a city...",
    ) as HTMLInputElement;
    const button = screen.getByRole("button", { name: "Search" });

    fireEvent.change(input, { target: { value: "Paris" } });
    fireEvent.click(button);

    // Wait for state update
    await new Promise((r) => setTimeout(r, 100));

    expect(input.value).toBe("");
  });

  it("should disable inputs while loading", async () => {
    const mockOnSearch = vi.fn(() => new Promise((r) => setTimeout(r, 100)));
    render(<SearchBar onSearch={mockOnSearch} />);

    const input = screen.getByPlaceholderText(
      "Search for a city...",
    ) as HTMLInputElement;
    const button = screen.getByRole("button", { name: "Search" });

    fireEvent.change(input, { target: { value: "Berlin" } });
    fireEvent.click(button);

    expect(input).toBeDisabled();
    expect(button).toBeDisabled();
  });
});
