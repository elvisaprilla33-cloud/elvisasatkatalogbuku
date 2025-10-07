// Data buku awal
export let books = [
  {
    id: 1,
    title: "Laut Bercerita",
    author: "Leila S. Chudori",
    isbn: "9786024246945",
    year: 2017,
    publisher: "Kepustakaan Populer Gramedia",
    category: "Sastra",
    price: 89000,
    description: "Novel tentang perjuangan dan kehilangan pada masa Orde Baru",
    cover: "/images/laut-bercerita.jpg"
  },
  {
    id: 2,
    title: "Bumi Manusia",
    author: "Pramoedya Ananta Toer",
    isbn: "9789799731234",
    year: 1980,
    publisher: "Lentera Dipantara",
    category: "Sastra",
    price: 95000,
    description: "Roman sejarah pertama dari Tetralogi Buru",
    cover: "/images/bumi-manusia.jpg"
  },
  {
    id: 3,
    title: "Filosofi Teras",
    author: "Henry Manampiring",
    isbn: "9786020643123",
    year: 2018,
    publisher: "Kompas",
    category: "Filsafat",
    price: 79000,
    description: "Filsafat Yunani-Romawi kuno untuk mental tangguh masa kini",
    cover: "/images/filosofi-teras.jpg"
  }
];

// Simpan ke localStorage
export const saveBooksToLocalStorage = () => {
  localStorage.setItem('books', JSON.stringify(books));
};

// Load dari localStorage
export const loadBooksFromLocalStorage = () => {
  const storedBooks = localStorage.getItem('books');
  if (storedBooks) {
    books = JSON.parse(storedBooks);
  }
  return books;
};

// Tambah buku baru
export const addBook = (newBook) => {
  const id = books.length > 0 ? Math.max(...books.map(book => book.id)) + 1 : 1;
  const book = { ...newBook, id };
  books.push(book);
  saveBooksToLocalStorage();
  return book;
};

// Update buku
export const updateBook = (id, updatedBook) => {
  const index = books.findIndex(book => book.id === id);
  if (index !== -1) {
    books[index] = { ...updatedBook, id };
    saveBooksToLocalStorage();
    return books[index];
  }
  return null;
};

// Hapus buku
export const deleteBook = (id) => {
  const index = books.findIndex(book => book.id === id);
  if (index !== -1) {
    books.splice(index, 1);
    saveBooksToLocalStorage();
    return true;
  }
  return false;
};