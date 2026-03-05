import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { RentalProvider } from './contexts/RentalContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Search from './pages/Search';
import BookDetail from './pages/BookDetail';
import RentPage from './pages/RentPage';
import RentalsList from './pages/RentalsList';
import NotFound from './pages/NotFound';

function App() {
  return (
    <RentalProvider>
      <Router>
        <div className="app">
          <Navbar />
          <main className="app__content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/search" element={<Search />} />
              <Route path="/book/:isbn" element={<BookDetail />} />
              <Route path="/rent/:isbn" element={<RentPage />} />
              <Route path="/rentals" element={<RentalsList />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </RentalProvider>
  );
}

export default App;
