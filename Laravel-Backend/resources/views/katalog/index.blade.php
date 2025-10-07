<h1>Katalog Buku</h1>
@foreach($books as $book)
    <p>
        <strong>Judul:</strong> {{ $book->judul }}<br>
        <strong>Penulis:</strong> {{ $book->penulis }}<br>
        <strong>ISBN:</strong> {{ $book->isbn }}
    </p>
@endforeach
