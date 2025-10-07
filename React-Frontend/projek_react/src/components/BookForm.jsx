import React, { useState, useEffect } from 'react';

const BookForm = ({ book, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    isbn: '',
    year: new Date().getFullYear(),
    publisher: '',
    category: '',
    price: 0,
    description: '',
    cover: ''
  });

  useEffect(() => {
    if (book) {
      setFormData(book);
    }
  }, [book]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'year' || name === 'price' ? Number(value) : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="book-form-overlay">
      <div className="book-form">
        <h2>{book ? 'Edit Buku' : 'Tambah Buku Baru'}</h2>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Judul Buku</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Penulis</label>
            <input
              type="text"
              name="author"
              value={formData.author}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>ISBN</label>
            <input
              type="text"
              name="isbn"
              value={formData.isbn}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Tahun Terbit</label>
              <input
                type="number"
                name="year"
                value={formData.year}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Harga (Rp)</label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Penerbit</label>
            <input
              type="text"
              name="publisher"
              value={formData.publisher}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Kategori</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
            >
              <option value="">Pilih Kategori</option>
              <option value="Sastra">Sastra</option>
              <option value="Filsafat">Filsafat</option>
              <option value="Sejarah">Sejarah</option>
              <option value="Teknologi">Teknologi</option>
              <option value="Bisnis">Bisnis</option>
              <option value="Kesehatan">Kesehatan</option>
              <option value="Pendidikan">Pendidikan</option>
              <option value="Agama">Agama</option>
              <option value="Agama">Novel</option>

            </select>
          </div>

          <div className="form-group">
            <label>Cover URL</label>
            <input
              type="text"
              name="cover"
              value={formData.cover}
              onChange={handleChange}
              placeholder="https://example.com/cover.jpg"
            />
          </div>

          <div className="form-group">
            <label>Deskripsi</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="4"
              required
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="btn-primary">
              {book ? 'Update Buku' : 'Tambah Buku'}
            </button>
            <button type="button" onClick={onCancel} className="btn-secondary">
              Batal
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookForm;