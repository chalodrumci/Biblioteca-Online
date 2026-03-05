import React, { createContext, useContext, useState, useEffect } from 'react';

const RentalContext = createContext();

export const useRentalsContext = () => useContext(RentalContext);

export const RentalProvider = ({ children }) => {
    const [rentals, setRentals] = useState(() => {
        const saved = localStorage.getItem('biblioteca_rentals');
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        localStorage.setItem('biblioteca_rentals', JSON.stringify(rentals));
    }, [rentals]);

    const rentBook = (book, days) => {
        // Basic fix to extract first isbn if given an array
        const isbn = Array.isArray(book.isbn) ? book.isbn[0] : book.isbn || book.id;
        const isAlreadyRented = rentals.find(r => r.isbn === isbn);
        if (!isAlreadyRented) {
            setRentals([...rentals, { ...book, isbn, rentDays: days, rentDate: new Date().toISOString() }]);
        }
    };

    const extendRental = (isbn, extraDays) => {
        setRentals(rentals.map(r =>
            r.isbn === isbn ? { ...r, rentDays: r.rentDays + extraDays } : r
        ));
    };

    const returnBook = (isbn) => {
        setRentals(rentals.filter(r => r.isbn !== isbn));
    };

    return (
        <RentalContext.Provider value={{ rentals, rentBook, extendRental, returnBook }}>
            {children}
        </RentalContext.Provider>
    );
};
