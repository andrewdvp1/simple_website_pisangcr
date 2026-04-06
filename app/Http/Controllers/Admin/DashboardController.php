<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Feedback;
use App\Models\MenuItem;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        return Inertia::render('admin/dashboard', [
            'stats' => [
                'feedbacks' => Feedback::count(),
                'unread' => Feedback::where('is_read', false)->count(),
                'menuItems' => MenuItem::count(),
            ],
        ]);
    }
}
