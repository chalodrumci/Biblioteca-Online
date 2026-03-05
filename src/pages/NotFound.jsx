import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/NotFound.css';

const NotFound = () => {
    return (
        <div className="not-found">
            <h1 className="not-found__code">404</h1>
            <h2 className="not-found__title">Página no encontrada</h2>
            <p className="not-found__desc">Lo sentimos, no pudimos encontrar la página que buscas.</p>
            <Link to="/" className="btn btn--primary not-found__btn">Volver al inicio</Link>
        </div>
    );
};

export default NotFound;
