<?php

namespace App\Http\Controllers;

use App\Models\AboutContent;
use App\Models\ContactInfo;
use App\Models\Feedback;
use App\Models\HeroSlide;
use App\Models\MenuItem;
use App\Models\PromoSlide;
use Illuminate\Http\Request;
use Inertia\Inertia;

class HomeController extends Controller
{
    public function index()
    {
        return Inertia::render('welcome', [
            'heroSlides' => HeroSlide::where('is_active', true)->orderBy('order')->get(),
            'promoSlides' => PromoSlide::where('is_active', true)->orderBy('order')->get(),
            'about' => AboutContent::first(),
            'menuItems' => MenuItem::where('is_active', true)->orderBy('order')->get(),
            'contact' => ContactInfo::first(),
        ]);
    }

    public function storeFeedback(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'message' => 'required|string',
        ]);

        Feedback::create($validated);

        return back()->with('success', 'Terima kasih! Pesan Anda telah terkirim.');
    }
}
