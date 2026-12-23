<?php

declare(strict_types=1);

use App\Http\Api\V1\Controllers\RegisterController;
use App\Http\Api\V1\Controllers\StatusController;
use Illuminate\Support\Facades\Route;

Route::get('/status', StatusController::class);
Route::post('/auth/register', RegisterController::class);
