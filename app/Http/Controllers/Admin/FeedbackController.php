<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Feedback;
use Inertia\Inertia;

class FeedbackController extends Controller
{
    public function index()
    {
        $feedbacks = Feedback::orderByDesc('created_at')->get();

        return Inertia::render('admin/feedback', [
            'feedbacks' => $feedbacks,
        ]);
    }

    public function markRead(Feedback $feedback)
    {
        $feedback->update(['is_read' => true]);

        return back();
    }

    public function destroy(Feedback $feedback)
    {
        $feedback->delete();

        return back()->with('success', 'Pesan berhasil dihapus.');
    }
}
