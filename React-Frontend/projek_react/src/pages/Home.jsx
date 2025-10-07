import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="home-page">
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1>Selamat Datang di Book.Ell</h1>
            <p>Temukan buku-buku terbaik dari berbagai kategori dan penulis ternama</p>
            <Link to="/catalog" className="btn-primary">
              Jelajahi Katalog
            </Link>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="container">
          <h2>Mengapa Memilih Kami?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">📚</div>
              <h3>Koleksi Lengkap</h3>
              <p>Ribuan buku dari berbagai genre dan kategori tersedia untuk Anda</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">🔍</div>
              <h3>Mudah Dicari</h3>
              <p>Temukan buku yang Anda cari dengan sistem pencarian yang intuitif</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">📖</div>
              <h3>Informasi Detail</h3>
              <p>Dapatkan informasi lengkap tentang setiap buku sebelum memilih</p>
            </div>
          </div>
        </div>
      </section>

      <section className="stats">
        <div className="container">
          <div className="stats-grid">
            <div className="stat">
              <h3>500+</h3>
              <p>Judul Buku</p>
            </div>
            <div className="stat">
              <h3>50+</h3>
              <p>Penerbit</p>
            </div>
            <div className="stat">
              <h3>15+</h3>
              <p>Kategori</p>
            </div>
            <div className="stat">
              <h3>1000+</h3>
              <p>Pengunjung Bulanan</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;