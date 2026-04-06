<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\PromoSlide;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class PromoController extends Controller
{
    public function index()
    {
        return Inertia::render('admin/promo', [
            'slides' => PromoSlide::orderBy('order')->get(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string|max:255',
            'image' => 'nullable|image|max:2048',
            'order' => 'integer',
            'is_active' => 'boolean',
        ]);

        if ($request->hasFile('image')) {
            $validated['image_path'] = $request->file('image')->store('promo', 'public');
        }
        unset($validated['image']);

        PromoSlide::create($validated);

        return back()->with('success', 'Promo berhasil ditambahkan.');
    }

    public function update(Request $request, PromoSlide $promoSlide)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string|max:255',
            'image' => 'nullable|image|max:2048',
            'order' => 'integer',
            'is_active' => 'boolean',
        ]);

        if ($request->hasFile('image')) {
            if ($promoSlide->image_path) {
                Storage::disk('public')->delete($promoSlide->image_path);
            }
            $validated['image_path'] = $request->file('image')->store('promo', 'public');
        }
        unset($validated['image']);

        $promoSlide->update($validated);

        return back()->with('success', 'Promo berhasil diperbarui.');
    }

    public function destroy(PromoSlide $promoSlide)
    {
        if ($promoSlide->image_path) {
            Storage::disk('public')->delete($promoSlide->image_path);
        }
        $promoSlide->delete();

        return back()->with('success', 'Promo berhasil dihapus.');
    }
}
