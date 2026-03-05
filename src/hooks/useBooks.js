import { useState, useEffect } from 'react';
import { searchBooks } from '../services/openLibraryApi';

export const useBooks = (searchTerm) => {
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!searchTerm) {
            setBooks([]);
            return;
        }

        let isMounted = true;
        const fetchBooks = async () => {
            setLoading(true);
            setError(null);
            try {
                const data = await searchBooks(searchTerm);
                if (isMounted) {
                    setBooks(data.docs || []);
                }
            } catch (err) {
                if (isMounted) {
                    setError(err.message || 'Error occurred while fetching books');
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        const debounceTimer = setTimeout(() => {
            fetchBooks();
        }, 500);

        return () => {
            isMounted = false;
            clearTimeout(debounceTimer);
        };
    }, [searchTerm]);

    return { books, loading, error };
};
