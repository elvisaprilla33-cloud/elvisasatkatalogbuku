import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import BookCatalog from './pages/BookCatalog';
import Contact from './pages/Contact';
import AdminLogin from './pages/AdminLogin';
import AdminPanel from './components/AdminPanel';
import { loadBooksFromLocalStorage } from './data/books';
import './styles/App.css';

function App() {
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    // Load books from localStorage on app start
    loadBooksFromLocalStorage();
    
    // Check if admin is logged in from localStorage
    const adminStatus = localStorage.getItem('isAdmin');
    if (adminStatus === 'true') {
      setIsAdmin(true);
    }
  }, []);

  const handleLogin = () => {
    setIsAdmin(true);
    localStorage.setItem('isAdmin', 'true');
  };

  const handleLogout = () => {
    setIsAdmin(false);
    localStorage.removeItem('isAdmin');
  };

  return (
    <Router>
      <div className="App">
        <Header isAdmin={isAdmin} onLogout={handleLogout} />
        
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/catalog" element={<BookCatalog />} />
            <Route path="/contact" element={<Contact />} />
            <Route 
              path="/admin-login" 
              element={
                isAdmin ? <Navigate to="/admin" /> : <AdminLogin onLogin={handleLogin} />
              } 
            />
            <Route 
              path="/admin" 
              element={
                isAdmin ? <AdminPanel /> : <Navigate to="/admin-login" />
              } 
            />
          </Routes>
        </main>
        
        <footer className="footer">
          <div className="container">
            <div className="footer-content">
              <div className="footer-section">
                <h3>Book.Ell</h3>
                <p>Platform katalog buku terpercaya dengan koleksi terlengkap</p>
              </div>
              
              <div className="footer-section">
                <h4>Quick Links</h4>
                <ul>
                  <li><a href="/">Beranda</a></li>
                  <li><a href="/catalog">Katalog</a></li>
                  <li><a href="/contact">Kontak</a></li>
                </ul>
              </div>
              
              <div className="footer-section">
                <h4>Kontak</h4>
                <p>Email: book.ell@gmail.com</p>
                <p>Telepon: (+6289762435678)</p>
              </div>
            </div>
            
            <div className="footer-bottom">
              <p>&copy; 2025 Book.Ell. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;