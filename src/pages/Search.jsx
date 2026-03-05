import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useBooks } from '../hooks/useBooks';
import SearchBar from '../components/SearchBar';
import BookList from '../components/BookList';
import '../styles/Search.css';

const useQuery = () => {
    return new URLSearchParams(useLocation().search);
};

const Search = () => {
    const query = useQuery().get('q') || '';
    const { books, loading, error, fetchBooks } = useBooks(query);

    return (
        <div className="search-page">
            <div className="search-page__header">
                <h2 className="search-page__title">Buscar Libros</h2>
                <SearchBar initialQuery={query} />
            </div>

            {query && (
                <p className="search-page__results-text">
                    Resultados para: <strong>{query}</strong>
                </p>
            )}

            {query && books.length === 0 && !loading && !error && (
                <div className="search-page__empty">
                    No se encontraron resultados para "{query}"
                </div>
            )}

            <BookList books={books} loading={loading} error={error} />
        </div>
    );
};

export default Search;
