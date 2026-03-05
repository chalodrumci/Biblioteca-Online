import React from 'react';
import '../styles/Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer__content">
                <p className="footer__text">
                    &copy; {new Date().getFullYear()} Biblioteca Online. Construido con React y Open Library API.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
