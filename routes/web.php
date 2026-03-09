<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\ClientController;
use App\Http\Controllers\Api\GeminiController;


Route::get('/', function () {
    return view('welcome');
});
Route::view('/', 'app');

Route::view('/{any?}', 'app')->where('any', '.*');

Route::get('/clients', [ClientController::class, 'index']);

Route::post('/ask', [GeminiController::class, 'ask']);


