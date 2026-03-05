import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getBookDetails, getBookCoverUrl } from '../services/openLibraryApi';
import { useRentalsContext } from '../contexts/RentalContext';
import '../styles/BookDetail.css';

const BookDetail = () => {
    const { isbn } = useParams();
    const navigate = useNavigate();
    const [book, setBook] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { rentals } = useRentalsContext();

    useEffect(() => {
        const fetchDetails = async () => {
            try {
                setLoading(true);
                const data = await getBookDetails(isbn);
                setBook(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchDetails();
    }, [isbn]);

    if (loading) return <div className="book-detail__loading">Cargando detalles del libro...</div>;
    if (error) return <div className="book-detail__error">Error: {error}</div>;
    if (!book) return <div className="book-detail__error">Libro no encontrado</div>;

    const isRented = rentals.find(r => r.isbn === isbn);
    const coverUrl = getBookCoverUrl(isbn);

    return (
        <div className="book-detail">
            <div className="book-detail__header">
                <button className="btn btn--secondary" onClick={() => navigate(-1)}>
                    &larr; Volver
                </button>
            </div>
            <div className="book-detail__content">
                <div className="book-detail__image-container">
                    <img src={coverUrl} alt={book.title} className="book-detail__image" />
                </div>
                <div className="book-detail__info">
                    <h1 className="book-detail__title">{book.title}</h1>
                    {book.publish_date && <p className="book-detail__date">Publicado: {book.publish_date}</p>}
                    {book.number_of_pages && <p className="book-detail__pages">Páginas: {book.number_of_pages}</p>}
                    {book.description && (
                        <div className="book-detail__description">
                            <h3>Descripción</h3>
                            <p>{typeof book.description === 'string' ? book.description : book.description.value}</p>
                        </div>
                    )}

                    <div className="book-detail__actions">
                        {isRented ? (
                            <button className="btn btn--secondary" onClick={() => navigate(`/rent/${isbn}`)}>
                                Gestionar Alquiler
                            </button>
                        ) : (
                            <button className="btn btn--primary" onClick={() => navigate(`/rent/${isbn}`, { state: { book } })}>
                                Alquilar Libro
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookDetail;
