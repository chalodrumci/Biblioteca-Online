import React from 'react';
import { Link } from 'react-router-dom';
import { useRentalsContext } from '../contexts/RentalContext';
import '../styles/Navbar.css';

const Navbar = () => {
    const { rentals } = useRentalsContext();

    return (
        <nav className="navbar">
            <div className="navbar__container">
                <Link to="/" className="navbar__logo">
                    📚 Biblioteca<span>Online</span>
                </Link>
                <ul className="navbar__links">
                    <li><Link to="/" className="navbar__link">Inicio</Link></li>
                    <li><Link to="/search" className="navbar__link">Buscar</Link></li>
                    <li>
                        <Link to="/rentals" className="navbar__link navbar__link--rentals">
                            Mis Alquileres
                            {rentals.length > 0 && <span className="navbar__badge">{rentals.length}</span>}
                        </Link>
                    </li>
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;
