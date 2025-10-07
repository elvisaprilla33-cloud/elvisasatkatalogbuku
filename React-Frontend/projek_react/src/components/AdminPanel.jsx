import React, { useState, useEffect } from 'react';
import BookCard from './BookCard';
import BookForm from './BookForm';
import { loadBooksFromLocalStorage, addBook, updateBook, deleteBook } from '../data/books';

const AdminPanel = () => {
  const [books, setBooks] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingBook, setEditingBook] = useState(null);

  useEffect(() => {
    const loadedBooks = loadBooksFromLocalStorage();
    setBooks(loadedBooks);
  }, []);

  const handleAddBook = () => {
    setEditingBook(null);
    setShowForm(true);
  };

  const handleEditBook = (book) => {
    setEditingBook(book);
    setShowForm(true);
  };

  const handleDeleteBook = (id) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus buku ini?')) {
      if (deleteBook(id)) {
        setBooks(loadBooksFromLocalStorage());
        alert('Buku berhasil dihapus!');
      }
    }
  };

  const handleSubmitBook = (bookData) => {
    if (editingBook) {
      // Update existing book
      updateBook(editingBook.id, bookData);
      alert('Buku berhasil diperbarui!');
    } else {
      // Add new book
      addBook(bookData);
      alert('Buku berhasil ditambahkan!');
    }
    
    setBooks(loadBooksFromLocalStorage());
    setShowForm(false);
    setEditingBook(null);
  };

  const handleCancelForm = () => {
    setShowForm(false);
    setEditingBook(null);
  };

  return (
    <div className="admin-panel">
      <div className="container">
        <div className="admin-header">
          <h1>Admin Panel</h1>
          <p>Kelola katalog buku Book.Ell</p>
          <button onClick={handleAddBook} className="btn-primary">
            + Tambah Buku Baru
          </button>
        </div>

        <div className="books-stats">
          <div className="stat-card">
            <h3>Total Buku</h3>
            <p>{books.length}</p>
          </div>
          <div className="stat-card">
            <h3>Kategori</h3>
            <p>{[...new Set(books.map(book => book.category))].length}</p>
          </div>
        </div>

        <div className="books-grid">
          {books.map(book => (
            <BookCard
              key={book.id}
              book={book}
              onEdit={handleEditBook}
              onDelete={handleDeleteBook}
              isAdmin={true}
            />
          ))}
        </div>

        {books.length === 0 && (
          <div className="no-books">
            <p>Belum ada buku dalam katalog.</p>
            <button onClick={handleAddBook} className="btn-primary">
              Tambah Buku Pertama
            </button>
          </div>
        )}

        {showForm && (
          <BookForm
            book={editingBook}
            onSubmit={handleSubmitBook}
            onCancel={handleCancelForm}
          />
        )}
      </div>
    </div>
  );
};

export default AdminPanel;