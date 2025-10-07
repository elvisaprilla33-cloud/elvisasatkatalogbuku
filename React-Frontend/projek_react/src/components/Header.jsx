import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Header = ({ isAdmin, onLogout }) => {
  const location = useLocation();

  return (
    <header className="header">
      <div className="container">
        <div className="logo">
          <Link to="/">Book.Ell</Link>
        </div>
        
        <nav className="nav">
          <Link 
            to="/" 
            className={location.pathname === '/' ? 'active' : ''}
          >
            Beranda
          </Link>
          <Link 
            to="/catalog" 
            className={location.pathname === '/catalog' ? 'active' : ''}
          >
            Katalog
          </Link>
          <Link 
            to="/contact" 
            className={location.pathname === '/contact' ? 'active' : ''}
          >
            Kontak
          </Link>
          
          {isAdmin ? (
            <>
              <Link 
                to="/admin" 
                className={location.pathname === '/admin' ? 'active' : ''}
              >
                Admin Panel
              </Link>
              <button onClick={onLogout} className="logout-btn">
                Logout
              </button>
            </>
          ) : (
            <Link 
              to="/admin-login" 
              className={location.pathname === '/admin-login' ? 'active' : ''}
            >
              Admin
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;