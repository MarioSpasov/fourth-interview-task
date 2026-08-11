import { useState, FormEvent, ChangeEvent } from "react";
import "./SearchBar.css";

export interface SearchBarProps {
  onSearch: (city: string) => Promise<void>;
}

export const SearchBar: React.FC<SearchBarProps> = ({ onSearch }) => {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    if (input.trim()) {
      setLoading(true);
      try {
        await onSearch(input);
      } finally {
        setLoading(false);
      }
      setInput("");
    }
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>): void => {
    setInput(e.target.value);
  };

  return (
    <form onSubmit={handleSubmit} className="search-bar">
      <input
        type="text"
        value={input}
        onChange={handleChange}
        placeholder="Search for a city..."
        disabled={loading}
        className="search-input"
      />
      <button type="submit" disabled={loading} className="search-button">
        {loading ? "Searching..." : "Search"}
      </button>
    </form>
  );
};
