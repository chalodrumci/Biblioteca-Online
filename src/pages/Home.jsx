import React from 'react';
import SearchBar from '../components/SearchBar';
import '../styles/Home.css';

const Home = () => {
    return (
        <div className="home">
            <div className="home__hero">
                <h1 className="home__title">Bienvenido a su Biblioteca Online</h1>
                <p className="home__subtitle">Explora millones de libros de forma gratuita</p>
                <div className="home__search">
                    <SearchBar />
                </div>
            </div>
            <div className="home__features">
                <div className="feature">
                    <span className="feature__icon">🔍</span>
                    <h3>Búsqueda Avanzada</h3>
                    <p>Encuentra tus libros por título, autor o ISBN fácilmente.</p>
                </div>
                <div className="feature">
                    <span className="feature__icon">📖</span>
                    <h3>Detalles Completos</h3>
                    <p>Accede a información detallada, portadas y fechas de publicación.</p>
                </div>
                <div className="feature">
                    <span className="feature__icon">⏳</span>
                    <h3>Alquiler Virtual</h3>
                    <p>Simula el alquiler de tus libros favoritos y extiende los plazos.</p>
                </div>
            </div>
        </div>
    );
};

export default Home;
