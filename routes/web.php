<?php

use App\Http\Controllers\Auth\GoogleController;
use App\Http\Controllers\CategoriesController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\ReportController;
use App\Http\Controllers\SocialLoginController;
use App\Http\Controllers\Transaction;
use App\Http\Controllers\TransactionController;
use App\Http\Controllers\UserController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});
Route::get('/auth/google', [GoogleController::class, 'redirectToGoogle'])->name('redirect.google');
Route::get('/auth/google/callback', [GoogleController::class, 'handleGoogleCallback']);

Route::get('auth/github', [SocialLoginController::class, 'redirectGithub'])->name('redirect.github');
Route::get('auth/github/callback', [SocialLoginController::class, 'handleGithubCallback']);
Route::get('/dashboard', [UserController::class, 'dashboard'])->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    Route::resource('transaction', TransactionController::class);
    Route::get('transactions/categoryFilter', [TransactionController::class, 'categoryFilter'])->name('transactions.categoryFilter');
    Route::resource('report', ReportController::class);
    Route::resource('category', CategoriesController::class);
});

require __DIR__.'/auth.php';
