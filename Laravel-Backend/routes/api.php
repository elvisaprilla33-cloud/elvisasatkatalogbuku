<?php

// use App\Http\Controllers\Api\BookController;
// use App\Http\Controllers\Api\AuthController;
// use Illuminate\Support\Facades\Route;

// // Public routes - untuk semua user
// Route::get('/books', [BookController::class, 'index']);
// Route::get('/books/{id}', [BookController::class, 'show']);

// // Admin routes - tanpa authentication sederhana
// Route::post('/admin/login', [AuthController::class, 'login']);
// Route::post('/admin/logout', [AuthController::class, 'logout']);

// // CRUD books - tanpa middleware token
// Route::post('/books', [BookController::class, 'store']);
// Route::put('/books/{id}', [BookController::class, 'update']);
// Route::delete('/books/{id}', [BookController::class, 'destroy']);
use App\Http\Controllers\Api\BookController;
use Illuminate\Support\Facades\Route;

// Public routes - untuk semua user
Route::get('/books', [BookController::class, 'index']);
Route::get('/books/{id}', [BookController::class, 'show']);

// CRUD books - tanpa authentication sederhana
Route::post('/books', [BookController::class, 'store']);
Route::put('/books/{id}', [BookController::class, 'update']);
Route::delete('/books/{id}', [BookController::class, 'destroy']);
