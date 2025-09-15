<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;
use PHPOpenSourceSaver\JWTAuth\Facades\JWTAuth;
use Laravel\Sanctum\PersonalAccessToken;

class AuthController extends Controller
{
    public function register(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'phone' => 'required|string|max:20|unique:users',
            'password' => 'required|string|min:8|confirmed',
            'locality_id' => 'required|exists:localities,id',
            'consent_whatsapp' => 'required|boolean',
            'consent_data_processing' => 'required|boolean',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'phone' => $request->phone,
            'password' => Hash::make($request->password),
            'role_id' => 3, // Default to 'user' role
            'locality_id' => $request->locality_id,
            'consent_whatsapp' => $request->consent_whatsapp,
            'consent_data_processing' => $request->consent_data_processing,
        ]);

        $token = $user->createToken('api-token')->plainTextToken;

        return response()->json([
            'message' => 'User registered successfully',
            'user' => $user,
            'token' => $token
        ], 201);
    }

    public function login(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'email' => 'required|string|email',
            'password' => 'required|string',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        if (!Auth::attempt($request->only('email', 'password'))) {
            return response()->json([
                'message' => 'Invalid credentials'
            ], 401);
        }

        $user = Auth::user();
        $token = $user->createToken('api-token')->plainTextToken;

        return response()->json([
            'message' => 'Login successful',
            'user' => $user,
            'token' => $token
        ]);
    }

    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json([
            'message' => 'Logged out successfully'
        ]);
    }

    public function refresh(Request $request)
    {
        $user = $request->user();
        $user->currentAccessToken()->delete();
        $token = $user->createToken('api-token')->plainTextToken;

        return response()->json([
            'message' => 'Token refreshed',
            'token' => $token
        ]);
    }

    // JWT endpoints for mobile
    public function mobileLogin(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'email' => 'required|string|email',
            'password' => 'required|string',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        $token = JWTAuth::attempt($request->only('email', 'password'));

        if (!$token) {
            return response()->json([
                'message' => 'Invalid credentials'
            ], 401);
        }

        $user = JWTAuth::user();

        return response()->json([
            'message' => 'Login successful',
            'user' => $user,
            'token' => $token
        ]);
    }

    public function mobileRefresh(Request $request)
    {
        try {
            $token = JWTAuth::refresh();
            return response()->json([
                'message' => 'Token refreshed',
                'token' => $token
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Token refresh failed'
            ], 401);
        }
    }

    // Points and redemptions
    public function points(Request $request)
    {
        $user = $request->user();
        $currentPoints = $user->getCurrentPoints();

        return response()->json([
            'current_points' => $currentPoints,
            'user' => $user
        ]);
    }

    public function pointsLedger(Request $request)
    {
        $user = $request->user();
        $ledger = $user->pointsLedger()
            ->with('collectionRequest')
            ->orderBy('created_at', 'desc')
            ->paginate(20);

        return response()->json($ledger);
    }

    public function redeemPoints(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'partner_id' => 'required|exists:partners,id',
            'points' => 'required|integer|min:1',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        $user = $request->user();
        $currentPoints = $user->getCurrentPoints();

        if ($currentPoints < $request->points) {
            return response()->json([
                'message' => 'Insufficient points'
            ], 400);
        }

        // Create redemption record
        $redemption = $user->redemptions()->create([
            'partner_id' => $request->partner_id,
            'points_used' => $request->points,
        ]);

        // Deduct points from ledger
        $user->pointsLedger()->create([
            'delta' => -$request->points,
            'reason' => 'Redemption',
            'redemption_id' => $redemption->id,
        ]);

        return response()->json([
            'message' => 'Points redeemed successfully',
            'redemption' => $redemption,
            'remaining_points' => $user->getCurrentPoints()
        ]);
    }

    public function redemptionsHistory(Request $request)
    {
        $user = $request->user();
        $redemptions = $user->redemptions()
            ->with('partner')
            ->orderBy('created_at', 'desc')
            ->paginate(20);

        return response()->json($redemptions);
    }

    // GDPR compliance
    public function exportData(Request $request)
    {
        $user = $request->user();

        $data = [
            'user' => $user,
            'addresses' => $user->addresses,
            'collection_requests' => $user->collectionRequests,
            'points_ledger' => $user->pointsLedger,
            'redemptions' => $user->redemptions,
            'notifications' => $user->notifications,
        ];

        return response()->json([
            'message' => 'Data export ready',
            'data' => $data
        ]);
    }

    public function deleteAccount(Request $request)
    {
        $user = $request->user();

        // Soft delete or anonymize data
        $user->update([
            'name' => 'Usuario eliminado',
            'email' => 'deleted_' . $user->id . '@deleted.local',
            'phone' => null,
            'consent_whatsapp' => false,
            'consent_data_processing' => false,
        ]);

        $user->delete();

        return response()->json([
            'message' => 'Account deleted successfully'
        ]);
    }
}