<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PromoSlide extends Model
{
    protected $fillable = ['title', 'description', 'image_path', 'order', 'is_active'];

    protected $casts = ['is_active' => 'boolean'];
}
