<?php

namespace Database\Seeders;

use App\Models\AboutContent;
use App\Models\ContactInfo;
use App\Models\HeroSlide;
use App\Models\MenuItem;
use App\Models\PromoSlide;
use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        User::firstOrCreate(
            ['email' => 'admin@pisangcrispyjuwara.com'],
            [
                'name' => 'Admin',
                'password' => bcrypt('password'),
                'email_verified_at' => now(),
            ]
        );

        HeroSlide::insert([
            ['title' => 'Pisang Crispy Juwara', 'subtitle' => 'Renyah, Gurih, dan Lezat!', 'image_path' => null, 'order' => 1, 'is_active' => true, 'created_at' => now(), 'updated_at' => now()],
            ['title' => 'Berbagai Varian Rasa', 'subtitle' => 'Coklat, Keju, Original, dan masih banyak lagi', 'image_path' => null, 'order' => 2, 'is_active' => true, 'created_at' => now(), 'updated_at' => now()],
            ['title' => 'Pesan Sekarang!', 'subtitle' => 'Tersedia di GoPay, GrabFood, dan ShopeeFood', 'image_path' => null, 'order' => 3, 'is_active' => true, 'created_at' => now(), 'updated_at' => now()],
        ]);

        PromoSlide::insert([
            ['title' => 'Promo Spesial Hari Ini', 'description' => 'Beli 2 gratis 1 untuk semua varian', 'image_path' => null, 'order' => 1, 'is_active' => true, 'created_at' => now(), 'updated_at' => now()],
            ['title' => 'Diskon Weekend', 'description' => 'Diskon 20% setiap Sabtu & Minggu', 'image_path' => null, 'order' => 2, 'is_active' => true, 'created_at' => now(), 'updated_at' => now()],
            ['title' => 'Paket Hemat Keluarga', 'description' => 'Hemat lebih banyak dengan paket keluarga', 'image_path' => null, 'order' => 3, 'is_active' => true, 'created_at' => now(), 'updated_at' => now()],
            ['title' => 'Free Ongkir', 'description' => 'Gratis ongkir untuk pembelian min. Rp 50.000', 'image_path' => null, 'order' => 4, 'is_active' => true, 'created_at' => now(), 'updated_at' => now()],
        ]);

        AboutContent::create([
            'title' => 'Tentang Pisang Crispy Juwara',
            'description' => 'Pisang Crispy Juwara adalah usaha kuliner yang berdiri sejak 2020, menghadirkan pisang crispy dengan cita rasa terbaik menggunakan bahan-bahan pilihan berkualitas tinggi. Kami berkomitmen untuk memberikan pengalaman kuliner yang menyenangkan dengan produk yang higienis, lezat, dan terjangkau untuk semua kalangan.',
            'image_path' => null,
        ]);

        $menuItems = [
            ['name' => 'Pisang Crispy Original', 'description' => 'Pisang crispy klasik dengan tepung renyah pilihan', 'order' => 1],
            ['name' => 'Pisang Crispy Coklat', 'description' => 'Dibalut coklat leleh premium yang menggugah selera', 'order' => 2],
            ['name' => 'Pisang Crispy Keju', 'description' => 'Taburan keju melimpah di atas pisang crispy renyah', 'order' => 3],
            ['name' => 'Pisang Crispy Strawberry', 'description' => 'Saus strawberry segar yang manis dan asam', 'order' => 4],
            ['name' => 'Pisang Crispy Matcha', 'description' => 'Perpaduan unik matcha Jepang dengan pisang crispy', 'order' => 5],
            ['name' => 'Pisang Crispy Karamel', 'description' => 'Saus karamel manis yang memanjakan lidah', 'order' => 6],
            ['name' => 'Pisang Crispy Mix', 'description' => 'Kombinasi dua topping favorit pilihan Anda', 'order' => 7],
            ['name' => 'Paket Keluarga', 'description' => 'Isi 10 pcs dengan pilihan 2 varian topping', 'order' => 8],
        ];

        foreach ($menuItems as $item) {
            MenuItem::create(array_merge($item, ['image_path' => null, 'is_active' => true]));
        }

        ContactInfo::create([
            'whatsapp' => '6281234567890',
            'email' => 'info@pisangcrispyjuwara.com',
            'address' => 'Jl. Raya Pisang No. 123, Kecamatan Juwara, Kota Bandung, Jawa Barat 40123',
            'gmaps_iframe' => '',
        ]);
    }
}
