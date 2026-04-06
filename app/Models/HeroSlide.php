<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class HeroSlide extends Model
{
    protected $fillable = ['title', 'subtitle', 'image_path', 'order', 'is_active'];

    protected $casts = ['is_active' => 'boolean'];
}
