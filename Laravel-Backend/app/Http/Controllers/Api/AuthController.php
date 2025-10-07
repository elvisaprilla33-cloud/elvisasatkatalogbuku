<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{
    public function login(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'password' => 'required'
        ]);

        $user = User::where('email', $request->email)->first();

        if (!$user || !Hash::check($request->password, $user->password)) {
            return response()->json(['error' => 'Invalid credentials'], 401);
        }

        if ($user->role !== 'admin') {
            return response()->json(['error' => 'Unauthorized access'], 403);
        }

        // Session based auth sederhana
        session(['admin_logged_in' => true, 'admin_user_id' => $user->id]);

        return response()->json([
            'message' => 'Login successful',
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'role' => $user->role
            ]
        ]);
    }

    public function logout(Request $request)
    {
        session()->forget(['admin_logged_in', 'admin_user_id']);

        return response()->json(['message' => 'Logout successful']);
    }

    public function checkAuth()
    {
        if (session('admin_logged_in')) {
            $user = User::find(session('admin_user_id'));
            return response()->json(['authenticated' => true, 'user' => $user]);
        }

        return response()->json(['authenticated' => false]);
    }
}
