import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/SearchBar.css';

const SearchBar = ({ initialQuery = '' }) => {
    const [query, setQuery] = useState(initialQuery);
    const navigate = useNavigate();

    const handleSearch = (e) => {
        e.preventDefault();
        if (query.trim()) {
            navigate(`/search?q=${encodeURIComponent(query)}`);
        }
    };

    return (
        <form className="search-bar" onSubmit={handleSearch}>
            <input
                type="text"
                className="search-bar__input"
                placeholder="Buscar por título, autor o ISBN..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
            />
            <button type="submit" className="btn btn--primary search-bar__btn">
                Buscar
            </button>
        </form>
    );
};

export default SearchBar;
