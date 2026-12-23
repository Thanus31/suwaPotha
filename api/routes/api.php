<?php

declare(strict_types=1);

use App\Http\Api\V1\Controllers\LoginController;
use App\Http\Api\V1\Controllers\LogoutController;
use App\Http\Api\V1\Controllers\RegisterController;
use App\Http\Api\V1\Controllers\StatusController;
use Illuminate\Support\Facades\Route;

Route::get('/status', StatusController::class);

Route::middleware('throttle:10,1')->group(function (): void {
    Route::post('/auth/register', RegisterController::class);
    Route::post('/auth/login', LoginController::class);
});

Route::middleware('auth:sanctum')->group(function (): void {
    Route::post('/auth/logout', LogoutController::class);
});
