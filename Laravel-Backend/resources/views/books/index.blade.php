@extends('layouts.app')

@section('content')
<div class="container">
    <h1>Daftar Buku</h1>

    <a href="{{ route('books.create') }}" class="btn btn-primary mb-3">+ Tambah Buku</a>

    <table class="table table-bordered">
        <thead>
            <tr>
                <th>Cover</th>
                <th>Judul</th>
                <th>Penulis</th>
                <th>ISBN</th>
                <th>Aksi</th>
            </tr>
        </thead>
        <tbody>
            @foreach($books as $book)
            <tr>
                <td>
                    @if($book->cover)
                        <img src="{{ asset('storage/'.$book->cover) }}" width="80">
                    @else
                        <span class="text-muted">No Cover</span>
                    @endif
                </td>
                <td>{{ $book->judul }}</td>
                <td>{{ $book->penulis }}</td>
                <td>{{ $book->isbn }}</td>
                <td>
                    <a href="{{ route('books.edit', $book) }}" class="btn btn-sm btn-warning">Edit</a>
                    <form action="{{ route('books.destroy', $book) }}" method="POST" style="display:inline;">
                        @csrf
                        @method('DELETE')
                        <button type="submit" class="btn btn-sm btn-danger"
                            onclick="return confirm('Yakin hapus?')">Hapus</button>
                    </form>
                </td>
            </tr>
            @endforeach
        </tbody>
    </table>

    {{ $books->links() }}
</div>
@endsection
