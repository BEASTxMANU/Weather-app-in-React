import React from "react";

export default function SearchBar({ city, setCity, onSearch, loading }) {
  const handleKeyDown = (e) => {
    if (e.key === "Enter") onSearch();
  };

  return (
    <div className="search-row">
      <div className="input-wrapper">
        <span className="input-icon">🔍</span>
        <input
          type="text"
          placeholder="Enter city name..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={handleKeyDown}
        />
      </div>
      <button onClick={onSearch} className={loading ? "btn loading" : "btn"}>
        {loading ? <span className="spinner"></span> : "Search"}
      </button>
    </div>
  );
}
