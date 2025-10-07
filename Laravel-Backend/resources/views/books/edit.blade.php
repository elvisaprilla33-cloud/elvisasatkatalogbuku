@extends('layouts.app')

@section('content')
<div class="container">
    <h1>Edit Buku</h1>

    {{-- Error message kalau validasi gagal --}}
    @if ($errors->any())
        <div class="alert alert-danger">
            <ul>
                @foreach ($errors->all() as $error)
                    <li>{{ $error }}</li>
                @endforeach
            </ul>
        </div>
    @endif

    {{-- form harus pakai enctype multipart kalau ada upload file --}}
    <form method="POST" enctype="multipart/form-data">
    <form action="{{ route('books.update', $book->id) }}" method="POST" enctype="multipart/form-data">
        @csrf
        @method('PUT')

        <div class="mb-3">
            <label class="form-label">Judul</label>
            <input type="text" name="judul" class="form-control"
                   value="{{ old('judul', $book->judul) }}" required>
        </div>

        <div class="mb-3">
            <label class="form-label">Penulis</label>
            <input type="text" name="penulis" class="form-control"
                   value="{{ old('penulis', $book->penulis) }}" required>
        </div>

        <div class="mb-3">
            <label class="form-label">ISBN</label>
            <input type="text" name="isbn" class="form-control"
                   value="{{ old('isbn', $book->isbn) }}" required>
        </div>

        <div class="mb-3">
            <label class="form-label">Kategori</label>
            <input type="text" name="kategori" class="form-control"
                   value="{{ old('kategori', $book->kategori) }}">
        </div>

        <div class="mb-3">
            <label class="form-label">Penerbit</label>
            <input type="text" name="penerbit" class="form-control"
                   value="{{ old('penerbit', $book->penerbit) }}">
        </div>

        <div class="mb-3">
            <label class="form-label">Tahun Terbit</label>
            <input type="number" name="tahun_terbit" class="form-control"
                   value="{{ old('tahun_terbit', $book->tahun_terbit) }}">
        </div>

        <div class="mb-3">
            <label class="form-label">Deskripsi</label>
            <textarea name="deskripsi" class="form-control">{{ old('deskripsi', $book->deskripsi) }}</textarea>
        </div>

        <div class="mb-3">
            <label class="form-label">Cover Buku</label>
            <input type="file" name="cover" class="form-control" accept="image/*">
            @if($book->cover)
                <p class="mt-2">Cover saat ini:</p>
                <img src="{{ asset('storage/'.$book->cover) }}" width="120" class="img-thumbnail">
            @endif
        </div>

        <button type="submit" class="btn btn-primary">Update</button>
        <a href="{{ route('books.index') }}" class="btn btn-secondary">Batal</a>
    </form>
</div>
@endsection
