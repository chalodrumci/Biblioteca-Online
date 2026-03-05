import React, { useState } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { useRentalsContext } from '../contexts/RentalContext';
import { getBookCoverUrl } from '../services/openLibraryApi';
import '../styles/RentPage.css';

const RentPage = () => {
    const { isbn } = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    const { rentals, rentBook, extendRental, returnBook } = useRentalsContext();

    const rentedBook = rentals.find(r => r.isbn === isbn);
    const bookToRent = rentedBook || location.state?.book;

    const [days, setDays] = useState(7);

    if (!bookToRent && !rentedBook) {
        return (
            <div className="rent-page__error">
                <h3>Libro no encontrado.</h3>
                <button className="btn btn--primary" onClick={() => navigate('/')}>Volver al inicio</button>
            </div>
        );
    }

    const handleRent = () => {
        if (!rentedBook) {
            rentBook({ ...bookToRent, coverUrl: getBookCoverUrl(isbn) }, days);
            alert(`¡Has alquilado "${bookToRent.title}" por ${days} días!`);
            navigate('/rentals');
        }
    };

    const handleExtend = () => {
        extendRental(isbn, days);
        alert(`¡Alquiler extendido por ${days} días!`);
        navigate('/rentals');
    };

    const handleReturn = () => {
        returnBook(isbn);
        alert('Libro devuelto con éxito.');
        navigate('/rentals');
    };

    return (
        <div className="rent-page">
            <div className="rent-page__card">
                <h2>{rentedBook ? 'Gestionar Alquiler' : 'Alquilar Libro'}</h2>
                <h3 className="rent-page__title">{bookToRent.title}</h3>

                {rentedBook && (
                    <div className="rent-page__info">
                        <p><strong>Días Restantes Iniciales:</strong> {rentedBook.rentDays}</p>
                        <p><strong>Fecha de Alquiler:</strong> {new Date(rentedBook.rentDate).toLocaleDateString()}</p>
                    </div>
                )}

                <div className="rent-page__form">
                    <label htmlFor="days">
                        {rentedBook ? 'Días a extender:' : 'Días de alquiler:'}
                    </label>
                    <input
                        type="number"
                        id="days"
                        min="1"
                        max="30"
                        value={days}
                        onChange={(e) => setDays(parseInt(e.target.value) || 1)}
                        className="rent-page__input"
                    />
                </div>

                <div className="rent-page__actions">
                    {rentedBook ? (
                        <>
                            <button className="btn btn--primary" onClick={handleExtend}>Extender Plazo</button>
                            <button className="btn btn--secondary" onClick={handleReturn}>Devolver Libro</button>
                        </>
                    ) : (
                        <button className="btn btn--primary" onClick={handleRent}>Confirmar Alquiler</button>
                    )}
                    <button className="btn btn--secondary rent-page__cancel" onClick={() => navigate(-1)}>Cancelar</button>
                </div>
            </div>
        </div>
    );
};

export default RentPage;
