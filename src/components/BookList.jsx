import React from 'react';
import BookCard from './BookCard';
import '../styles/BookList.css';

const BookList = ({ books, loading, error }) => {
    if (loading) return <div className="book-list__status">Cargando libros...</div>;
    if (error) return <div className="book-list__status book-list__status--error">{error}</div>;
    if (!books || books.length === 0) return null;

    return (
        <div className="book-list">
            {books.map((book, idx) => (
                <BookCard key={book.key || book.id || idx} book={book} />
            ))}
        </div>
    );
};

export default BookList;
