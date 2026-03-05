import React from 'react';
import { Link } from 'react-router-dom';
import { getBookCoverUrl } from '../services/openLibraryApi';
import { useRentalsContext } from '../contexts/RentalContext';
import '../styles/BookCard.css';

const BookCard = ({ book }) => {
    const { rentBook, rentals } = useRentalsContext();

    const isbn = book.isbn ? book.isbn[0] : null;
    const coverUrl = isbn ? getBookCoverUrl(isbn) : (book.cover_i ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg` : 'https://via.placeholder.com/150x200?text=Sin+Portada');
    const bookId = isbn || (book.key ? book.key.split('/').pop() : book.id);

    const isRented = rentals.find(r => (isbn && r.isbn === isbn) || r.key === book.key || r.isbn === bookId);

    const handleRent = (e) => {
        e.preventDefault();
        if (!isRented) {
            rentBook({ ...book, isbn: bookId, coverUrl }, 7);
            alert('¡Libro alquilado por 7 días!');
        }
    };

    return (
        <Link to={`/book/${bookId}`} className="book-card">
            <div className="book-card__image-container">
                <img src={coverUrl} alt={`Portada de ${book.title}`} className="book-card__image" loading="lazy" />
            </div>
            <div className="book-card__content">
                <h3 className="book-card__title">{book.title}</h3>
                {book.author_name && <p className="book-card__author">{book.author_name.join(', ')}</p>}
                {book.first_publish_year && <span className="book-card__year">{book.first_publish_year}</span>}

                <div className="book-card__actions">
                    {isRented ? (
                        <span className="book-card__status book-card__status--rented">Alquilado</span>
                    ) : (
                        <button className="btn btn--primary book-card__btn" onClick={handleRent}>
                            Alquilar
                        </button>
                    )}
                </div>
            </div>
        </Link>
    );
};

export default BookCard;
