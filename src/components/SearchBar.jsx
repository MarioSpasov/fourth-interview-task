import { useState } from "react";
import "./SearchBar.css";

export const SearchBar = ({ onSearch }) => {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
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

  return (
    <form onSubmit={handleSubmit} className="search-bar">
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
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
