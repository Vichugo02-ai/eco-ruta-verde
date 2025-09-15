<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\CollectionRequestController;
use App\Http\Controllers\CollectionEventController;
use App\Http\Controllers\ReportsController;
use App\Http\Controllers\CatalogController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/

Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});

// Auth routes
Route::prefix('auth')->group(function () {
    Route::post('register', [AuthController::class, 'register']);
    Route::post('login', [AuthController::class, 'login']);
    Route::post('logout', [AuthController::class, 'logout'])->middleware('auth:sanctum');
    Route::post('refresh', [AuthController::class, 'refresh'])->middleware('auth:sanctum');

    // JWT routes for mobile
    Route::post('mobile/login', [AuthController::class, 'mobileLogin']);
    Route::post('mobile/refresh', [AuthController::class, 'mobileRefresh']);
});

// Catalogs
Route::get('localities', [CatalogController::class, 'localities']);
Route::get('residue-types', [CatalogController::class, 'residueTypes']);
Route::get('companies', [CatalogController::class, 'companies']);
Route::get('partners', [CatalogController::class, 'partners']);

// Protected routes
Route::middleware(['auth:sanctum', 'audit'])->group(function () {
    // Collection requests
    Route::apiResource('requests', CollectionRequestController::class);

    // Collection events (for collectors)
    Route::post('collections', [CollectionEventController::class, 'store']);
    Route::get('collections/{request}', [CollectionEventController::class, 'show']);

    // Routes & turns
    Route::get('routes', [CollectionRequestController::class, 'routes']);
    Route::get('routes/{route}/stops', [CollectionRequestController::class, 'routeStops']);

    // Points & redemptions
    Route::get('me/points', [AuthController::class, 'points']);
    Route::get('me/points/ledger', [AuthController::class, 'pointsLedger']);
    Route::post('redemptions', [AuthController::class, 'redeemPoints']);
    Route::get('redemptions', [AuthController::class, 'redemptionsHistory']);

    // Reports
    Route::get('reports/user', [ReportsController::class, 'userReport']);
    Route::get('reports/global', [ReportsController::class, 'globalReport']);
    Route::get('reports/company/{company}', [ReportsController::class, 'companyReport']);

    // Privacy & data management
    Route::post('gdpr/export', [AuthController::class, 'exportData']);
    Route::delete('gdpr/delete', [AuthController::class, 'deleteAccount']);
});