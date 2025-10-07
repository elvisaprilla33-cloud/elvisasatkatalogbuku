import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Pesan Anda telah terkirim! Terima kasih atas feedbacknya.');
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
  };

  return (
    <div className="contact-page">
      <div className="container">
        <div className="page-header">
          <h1>Hubungi Kami</h1>
          <p>Kami senang mendengar dari Anda</p>
        </div>

        <div className="contact-content">
          <div className="contact-info">
            <h2>Informasi Kontak</h2>
            
            <div className="contact-item">
              <div className="contact-icon">📍</div>
              <div>
                <h3>Alamat</h3>
                <p>Jl. Podorejo Barat No. 29-37<br />Jawa Tengah 10270</p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">📞</div>
              <div>
                <h3>Telepon</h3>
                <p>(+6289762435678)</p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">✉️</div>
              <div>
                <h3>Email</h3>
                <p>book.ell@gmail.com</p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">🕒</div>
              <div>
                <h3>Jam Operasional</h3>
                <p>Senin - Jumat: 09:00 - 18:00<br />Sabtu: 09:00 - 15:00</p>
              </div>
            </div>
          </div>

          <div className="contact-form">
            <h2>Kirim Pesan</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Nama Lengkap</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>No Telepon</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Email</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Pesan</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="5"
                  required
                />
              </div>

              <button type="submit" className="btn-primary">
                Kirim Pesan
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;