<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\AboutContent;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class AboutController extends Controller
{
    public function index()
    {
        return Inertia::render('admin/about', [
            'about' => AboutContent::first(),
        ]);
    }

    public function update(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'image' => 'nullable|image|max:2048',
        ]);

        $about = AboutContent::firstOrNew([]);

        if ($request->hasFile('image')) {
            if ($about->image_path) {
                Storage::disk('public')->delete($about->image_path);
            }
            $validated['image_path'] = $request->file('image')->store('about', 'public');
        }
        unset($validated['image']);

        $about->fill($validated)->save();

        return back()->with('success', 'Konten tentang usaha berhasil diperbarui.');
    }
}
