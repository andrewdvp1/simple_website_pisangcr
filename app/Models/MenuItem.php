<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class MenuItem extends Model
{
    protected $fillable = ['name', 'description', 'image_path', 'order', 'is_active'];

    protected $casts = ['is_active' => 'boolean'];
}
