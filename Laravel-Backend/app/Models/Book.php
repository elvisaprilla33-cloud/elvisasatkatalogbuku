<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Book extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'author',
        'isbn',
        'description',
        'published_year',
        'publisher',
        'page_count',
        'language',
        'cover_image'
    ];

    protected $casts = [
        'year' => 'integer',
    ];
}
