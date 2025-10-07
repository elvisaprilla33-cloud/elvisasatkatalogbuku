<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Kategori; // jika ada model Kategori

class KategoriController extends Controller
{
    public function index()
    {
        // contoh: ambil semua data kategori
        $kategori = Kategori::all();
        return view('kategori.index', compact('kategori'));
    }

    public function create()
    {
        return view('kategori.create');
    }

    public function store(Request $request)
    {
        // validasi & simpan data
        $request->validate(['nama' => 'required|string|max:255']);
        Kategori::create(['nama' => $request->nama]);
        return redirect()->route('kategori.index');
    }

    // tambahkan edit, update, destroy sesuai kebutuhan
}
