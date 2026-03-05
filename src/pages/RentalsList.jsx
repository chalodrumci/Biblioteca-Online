import React from 'react';
import { useRentalsContext } from '../contexts/RentalContext';
import BookCard from '../components/BookCard';
import '../styles/RentalsList.css';

const RentalsList = () => {
    const { rentals } = useRentalsContext();

    if (rentals.length === 0) {
        return (
            <div className="rentals-list__empty">
                <h2>No tienes libros alquilados</h2>
                <p>¡Explora nuestro catálogo y empieza a leer!</p>
            </div>
        );
    }

    return (
        <div className="rentals-list">
            <h2 className="rentals-list__title">Mis Alquileres ({rentals.length})</h2>
            <div className="rentals-list__grid">
                {rentals.map(book => (
                    <BookCard key={book.isbn} book={book} />
                ))}
            </div>
        </div>
    );
};

export default RentalsList;
