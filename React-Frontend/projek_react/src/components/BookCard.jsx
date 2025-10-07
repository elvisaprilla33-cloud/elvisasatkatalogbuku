import React from 'react';

const BookCard = ({ book, onEdit, onDelete, isAdmin = false }) => {
  if (!book) return null; // antisipasi data kosong

  return (
    <div className="book-card">
      <div className="book-image">
        {book.cover ? (
          <img src={book.cover} alt={book.title || 'Tanpa judul'} />
        ) : (
          <div className="book-placeholder">
            <span>{book.title?.charAt(0) || '-'}</span>
          </div>
        )}
      </div>
      
      <div className="book-info">
        <h3 className="book-title">{book.title || 'Judul tidak tersedia'}</h3>
        <p className="book-author">Oleh: {book.author || '-'}</p>
        <p className="book-isbn">ISBN: {book.isbn || '-'}</p>
        <p className="book-year">Tahun: {book.year || '-'}</p>
        <p className="book-publisher">Penerbit: {book.publisher || '-'}</p>
        <p className="book-category">Kategori: {book.category || '-'}</p>
        
        {/* ✅ Aman dari error kalau price undefined */}
        <p className="book-price">
          Harga: Rp {book.price ? book.price.toLocaleString('id-ID') : '0'}
        </p>

        <p className="book-description">
          {book.description || 'Tidak ada deskripsi'}
        </p>
        
        {isAdmin && (
          <div className="book-actions">
            <button 
              onClick={() => onEdit(book)}
              className="btn-edit"
            >
              Edit
            </button>
            <button 
              onClick={() => onDelete(book.id)}
              className="btn-delete"
            >
              Hapus
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookCard;
