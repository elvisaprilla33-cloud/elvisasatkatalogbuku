<?php

// namespace Database\Seeders;

// use Illuminate\Database\Seeder;
// use App\Models\User;
// use App\Models\Book;
// use Illuminate\Support\Facades\Hash;

// class DatabaseSeeder extends Seeder
// {
//     public function run()
//     {
//         // Create admin user
//         User::create([
//             'name' => 'Administrator',
//             'email' => 'admin@bookcatalog.com',
//             'password' => Hash::make('password123'),
//             'role' => 'admin',
//         ]);

//         // Sample books
//         $books = [
//             [
//                 'title' => 'The Great Gatsby',
//                 'author' => 'F. Scott Fitzgerald',
//                 'isbn' => '9780743273565',
//                 'description' => 'A classic novel of the Jazz Age',
//                 'published_year' => 1925,
//                 'publisher' => 'Scribner',
//                 'page_count' => 180,
//                 'language' => 'English',
//                 'cover_image' => 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400'
//             ],
//             [
//                 'title' => 'To Kill a Mockingbird',
//                 'author' => 'Harper Lee',
//                 'isbn' => '9780061120084',
//                 'description' => 'A novel about racial inequality and moral growth',
//                 'published_year' => 1960,
//                 'publisher' => 'J.B. Lippincott & Co.',
//                 'page_count' => 281,
//                 'language' => 'English',
//                 'cover_image' => 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400'
//             ],
//             [
//                 'title' => '1984',
//                 'author' => 'George Orwell',
//                 'isbn' => '9780451524935',
//                 'description' => 'Dystopian social science fiction novel',
//                 'published_year' => 1949,
//                 'publisher' => 'Secker & Warburg',
//                 'page_count' => 328,
//                 'language' => 'English',
//                 'cover_image' => 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400'
//             ]
//         ];

//         foreach ($books as $book) {
//             Book::create($book);
//         }
//     }
// }
namespace Database\Seeders;

use App\Models\Book;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run()
    {
        Book::create([
            'title' => 'The Great Gatsby',
            'author' => 'F. Scott Fitzgerald',
            'isbn' => '9780743273565',
            'description' => 'A classic novel of the Jazz Age',
            'published_year' => 1925,
            'publisher' => 'Scribner',
            'page_count' => 180,
            'language' => 'English',
            'cover_image' => 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400'
        ]);

        Book::create([
            'title' => 'To Kill a Mockingbird',
            'author' => 'Harper Lee',
            'isbn' => '9780061120084',
            'description' => 'A novel about racial inequality and moral growth',
            'published_year' => 1960,
            'publisher' => 'J.B. Lippincott & Co.',
            'page_count' => 281,
            'language' => 'English',
            'cover_image' => 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400'
        ]);
    }
}
