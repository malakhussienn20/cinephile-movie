import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { FaSearch } from "react-icons/fa";

export default function SearchBar() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    if (expanded && inputRef.current) {
      inputRef.current.focus();
    }
  }, [expanded]);

  const onChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    if (value.trim() === "") {
      navigate("/");
      setExpanded(false);
    } else {
      navigate(`/search?q=${encodeURIComponent(value)}`);
    }
  };

  return (
    <div className="relative flex items-center">
      {!expanded && (
        <button
          aria-label="Open search"
          className="w-9 h-9 flex items-center justify-center rounded-full bg-pink-500 text-white hover:bg-pink-600 shadow"
          onClick={() => setExpanded(true)}
        >
          <FaSearch size={14} />
        </button>
      )}
      {expanded && (
        <div className="relative">
          <FaSearch
            size={14}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            ref={inputRef}
            className="w-64 pl-9 pr-3 py-2 rounded-full bg-gray-900 text-white placeholder-gray-400 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition-shadow"
            placeholder="Search movies or TV..."
            value={query}
            onChange={onChange}
            onBlur={() => {
              if (!query) setExpanded(false);
            }}
          />
        </div>
      )}
    </div>
  );
}
