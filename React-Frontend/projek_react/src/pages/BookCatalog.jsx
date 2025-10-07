import React, { useState, useEffect } from 'react';
import BookCard from '../components/BookCard';
import { loadBooksFromLocalStorage } from '../data/books';

const BookCatalog = () => {
  const [books, setBooks] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  useEffect(() => {
    const loadedBooks = loadBooksFromLocalStorage();
    setBooks(loadedBooks);
  }, []);


  // Filter buku berdasarkan pencarian dan kategori
  const filteredBooks = books.filter(book => {
  const matchesSearch = book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         book.isbn.includes(searchTerm);
    const matchesCategory = !selectedCategory || book.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  // Dapatkan kategori unik
  const categories = [...new Set(books.map(book => book.category))];

  return (
    <div className="catalog-page">
      <div className="container">
        <div className="page-header">
          <h1>Katalog Buku</h1>
          <p>Temukan buku yang Anda cari dari koleksi kami</p>
        </div>

        <div className="catalog-controls">
          <div className="search-box">
            <input
              type="text"
              placeholder="Cari judul, penulis, atau ISBN..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="filter-box">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              <option value="">Semua Kategori</option>
              {categories.map(category => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="books-count">
          Menampilkan {filteredBooks.length} dari {books.length} buku
        </div>

        <div className="books-grid">
          {filteredBooks.length > 0 ? (
            filteredBooks.map(book => (
              <BookCard key={book.id} book={book} />
            ))
          ) : (
            <div className="no-books">
              <p>Tidak ada buku yang ditemukan.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookCatalog;