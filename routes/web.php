<?php

use App\Http\Controllers\Admin\AboutController;
use App\Http\Controllers\Admin\ContactController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\FeedbackController;
use App\Http\Controllers\Admin\HeroController;
use App\Http\Controllers\Admin\MenuItemController;
use App\Http\Controllers\Admin\PromoController;
use App\Http\Controllers\HomeController;
use Illuminate\Support\Facades\Route;
use Laravel\Fortify\Features;

// Public routes
Route::get('/', [HomeController::class, 'index'])->name('home');
Route::post('/feedback', [HomeController::class, 'storeFeedback'])->name('feedback.store');

// Admin routes - hidden path
Route::prefix('kelola-pcj')->middleware(['auth', 'verified'])->name('admin.')->group(function () {
    Route::get('/', [DashboardController::class, 'index'])->name('dashboard');

    Route::get('/hero', [HeroController::class, 'index'])->name('hero.index');
    Route::post('/hero', [HeroController::class, 'store'])->name('hero.store');
    Route::post('/hero/{heroSlide}', [HeroController::class, 'update'])->name('hero.update');
    Route::delete('/hero/{heroSlide}', [HeroController::class, 'destroy'])->name('hero.destroy');

    Route::get('/promo', [PromoController::class, 'index'])->name('promo.index');
    Route::post('/promo', [PromoController::class, 'store'])->name('promo.store');
    Route::post('/promo/{promoSlide}', [PromoController::class, 'update'])->name('promo.update');
    Route::delete('/promo/{promoSlide}', [PromoController::class, 'destroy'])->name('promo.destroy');

    Route::get('/tentang', [AboutController::class, 'index'])->name('about.index');
    Route::post('/tentang', [AboutController::class, 'update'])->name('about.update');

    Route::get('/katalog', [MenuItemController::class, 'index'])->name('menu.index');
    Route::post('/katalog', [MenuItemController::class, 'store'])->name('menu.store');
    Route::post('/katalog/{menuItem}', [MenuItemController::class, 'update'])->name('menu.update');
    Route::delete('/katalog/{menuItem}', [MenuItemController::class, 'destroy'])->name('menu.destroy');

    Route::get('/kontak', [ContactController::class, 'index'])->name('contact.index');
    Route::post('/kontak', [ContactController::class, 'update'])->name('contact.update');

    Route::get('/pesan', [FeedbackController::class, 'index'])->name('feedback.index');
    Route::patch('/pesan/{feedback}/read', [FeedbackController::class, 'markRead'])->name('feedback.read');
    Route::delete('/pesan/{feedback}', [FeedbackController::class, 'destroy'])->name('feedback.destroy');
});

// Keep existing auth dashboard
Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
});

require __DIR__.'/settings.php';
