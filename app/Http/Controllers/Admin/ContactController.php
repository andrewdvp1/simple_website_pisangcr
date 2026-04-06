<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ContactInfo;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ContactController extends Controller
{
    public function index()
    {
        return Inertia::render('admin/contact', [
            'contact' => ContactInfo::first(),
        ]);
    }

    public function update(Request $request)
    {
        $validated = $request->validate([
            'whatsapp' => 'nullable|string|max:20',
            'email' => 'nullable|email|max:255',
            'address' => 'nullable|string',
            'gmaps_iframe' => 'nullable|string',
        ]);

        $contact = ContactInfo::firstOrNew([]);
        $contact->fill($validated)->save();

        return back()->with('success', 'Informasi kontak berhasil diperbarui.');
    }
}
