<?php

// namespace App\Http\Controllers;

// use App\Models\Book;
// use Illuminate\Http\Request;

// class BookController extends Controller
// {
//     public function __construct()
//     {
//         $this->middleware('auth')->except([
//             'publicIndex',
//             'apiIndex',
//             'apiShow'
//         ]);
//     }

//     // ===== Halaman publik katalog buku =====
//     public function publicIndex()
//     {
//         $books = Book::orderBy('judul')->paginate(10);
//         return view('katalog.index', compact('books'));
//     }

//     // ===== Bagian Admin (CRUD halaman web) =====
//     public function index()
//     {
//         $books = Book::orderBy('judul')->paginate(10);
//         return view('books.index', compact('books'));
//     }

//     public function create()
//     {
//         return view('books.create');
//     }

//     public function store(Request $r)
// {
//     $r->validate([
//         'judul'        => 'required|string|max:255',
//         'penulis'      => 'required|string|max:255',
//         'isbn'         => 'required|string|unique:books,isbn|max:20',
//         'kategori'     => 'nullable|string|max:100',
//         'penerbit'     => 'nullable|string|max:255',
//         'tahun_terbit' => 'nullable|integer|min:1000|max:' . date('Y'),
//         'deskripsi'    => 'nullable|string',
//         'cover'        => 'nullable|image|max:2048',
//     ]);

//     $data = $r->only(['judul','penulis','isbn','kategori','penerbit','tahun_terbit','deskripsi']);

//     if ($r->hasFile('cover')) {
//         $data['cover'] = $r->file('cover')->store('covers', 'public');
//         // simpan hanya path (ex: "covers/xyz.jpg")
//     }

//     Book::create($data);

//     return redirect()->route('books.index')->with('success', 'Buku ditambahkan.');
// }


//     public function edit(Book $book)
//     {
//         return view('books.edit', compact('book'));
//     }

//     public function update(Request $r, Book $book)
//     {
//         $r->validate([
//             'judul'        => 'required|string|max:255',
//             'penulis'      => 'required|string|max:255',
//             'isbn'         => 'required|string|max:20|unique:books,isbn,' . $book->id,
//             'kategori'     => 'nullable|string|max:100',
//             'penerbit'     => 'nullable|string|max:255',
//             'tahun_terbit' => 'nullable|integer|min:1000|max:' . date('Y'),
//             'deskripsi'    => 'nullable|string',
//             'cover'        => 'nullable|image|max:2048',
//         ]);

//         $data = $r->only(['judul', 'penulis', 'isbn', 'kategori', 'penerbit', 'tahun_terbit', 'deskripsi']);

//         if ($r->hasFile('cover')) {
//             $data['cover'] = $r->file('cover')->store('covers', 'public');
//         }

//         $book->update($data);

//         return redirect()->route('books.index')->with('success', 'Buku diupdate.');
//     }


//     public function destroy(Book $book)
//     {
//         $book->delete();
//         return redirect()->route('books.index')->with('success', 'Buku dihapus.');
//     }

//     // ===== API untuk frontend React =====

//     public function apiIndex()
//     {
//         return response()->json(Book::orderBy('judul')->get());
//     }

//     public function apiShow(Book $book)
//     {
//         return response()->json($book);
//     }

//     public function apiStore(Request $r)
//     {
//         $r->validate([
//             'judul'        => 'required|string|max:255',
//             'penulis'      => 'required|string|max:255',
//             'isbn'         => 'required|string|unique:books,isbn|max:20',
//             'kategori'     => 'nullable|string|max:100',
//             'penerbit'     => 'nullable|string|max:255',
//             'tahun_terbit' => 'nullable|integer|min:1000|max:' . date('Y'),
//             'deskripsi'    => 'nullable|string',
//             'cover'        => 'nullable|image|max:2048',
//         ]);

//         $data = $r->only([
//             'judul',
//             'penulis',
//             'isbn',
//             'kategori',
//             'penerbit',
//             'tahun_terbit',
//             'deskripsi'
//         ]);

//         if ($r->hasFile('cover')) {
//             $data['cover'] = $r->file('cover')->store('covers', 'public');
//         }

//         $book = Book::create($data);

//         return response()->json($book, 201);
//     }

//     public function apiUpdate(Request $r, Book $book)
//     {
//         $r->validate([
//             'judul'        => 'required|string|max:255',
//             'penulis'      => 'required|string|max:255',
//             'isbn'         => 'required|string|unique:books,isbn,' . $book->id . '|max:20',
//             'kategori'     => 'nullable|string|max:100',
//             'penerbit'     => 'nullable|string|max:255',
//             'tahun_terbit' => 'nullable|integer|min:1000|max:' . date('Y'),
//             'deskripsi'    => 'nullable|string',
//             'cover'        => 'nullable|image|max:2048',
//         ]);

//         $data = $r->only([
//             'judul',
//             'penulis',
//             'isbn',
//             'kategori',
//             'penerbit',
//             'tahun_terbit',
//             'deskripsi'
//         ]);

//         if ($r->hasFile('cover')) {
//             $data['cover'] = $r->file('cover')->store('covers', 'public');
//         }

//         $book->update($data);

//         return response()->json($book);
//     }

//     public function apiDestroy(Book $book)
//     {
//         $book->delete();
//         return response()->json(null, 204);
//     }
// }
namespace App\Http\Controllers;

use App\Models\Book;
use Illuminate\Http\Request;

class BookController extends Controller
{
    public function index()
    {
        return Book::all();
    }

    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required',
            'author' => 'required',
            'isbn' => 'required|unique:books',
            'year' => 'required|integer',
            'pages' => 'required|integer',
            'language' => 'required',
        ]);

        return Book::create($request->all());
    }

    public function show($id)
    {
        return Book::findOrFail($id);
    }

    public function update(Request $request, $id)
    {
        $book = Book::findOrFail($id);

        $request->validate([
            'title' => 'sometimes|required',
            'author' => 'sometimes|required',
            'isbn' => 'sometimes|required|unique:books,isbn,' . $book->id,
            'year' => 'sometimes|required|integer',
            'pages' => 'sometimes|required|integer',
            'language' => 'sometimes|required',
        ]);

        $book->update($request->all());

        return $book;
    }

    public function destroy($id)
    {
        Book::destroy($id);

        return response()->noContent();
    }
}
