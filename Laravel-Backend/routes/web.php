<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\BookController;
use App\Http\Controllers\AuthManualController;

// ----------------------
// Bagian untuk User (Publik)
// ----------------------
Route::get('/katalog', [BookController::class, 'publicIndex'])->name('katalog');
Route::get('/{any}', function () {
    return view('welcome'); // isi welcome.blade.php harus load React app
})->where('any', '.*');

// ----------------------
// Bagian untuk Admin
// ----------------------

// Tambahan: route login yang langsung me-render view resources/views/auth/login.blade.php
Route::get('/login', function () {
    return view('auth.login');
})->name('login');

// Jika kamu masih ingin login versi controller manual,
// kamu bisa tetap membiarkannya seperti ini (opsional, boleh dihapus jika tak dipakai)
Route::post('login',  [AuthManualController::class, 'login']);
Route::post('logout', [AuthManualController::class, 'logout'])->name('logout');

// CRUD buku khusus admin (wajib login)
Route::middleware(['auth'])->group(function () {
    Route::resource('books', BookController::class)->except(['show']);
});
