import React, { useState, useEffect } from "react";
import { useDebounce } from "../../hooks/customHooks";
import "./SearchBar.css";

const SearchBar = ({ onSearch, placeholder = "Search tasks..." }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  // Call onSearch when debounced search term changes
  useEffect(() => {
    onSearch(debouncedSearchTerm);
  }, [debouncedSearchTerm, onSearch]);

  const handleInputChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    // Remove immediate onSearch call - debounce handles it
  };

  const handleClear = () => {
    setSearchTerm("");
    // onSearch("") will be called via useEffect when searchTerm changes
  };

  return (
    <div className="search-bar">
      <div className="search-container">
        <input
          type="text"
          placeholder={placeholder}
          value={searchTerm}
          onChange={handleInputChange}
          className="search-input"
        />
        {searchTerm && (
          <button onClick={handleClear} className="btn-clear-search">
            ✕
          </button>
        )}
      </div>
    </div>
  );
};

export default SearchBar;
