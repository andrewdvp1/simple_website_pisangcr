# 🍌 Pisang Crispy Juwara — Website Resmi

Website profil dan pemasaran untuk kedai **Pisang Crispy Juwara**, dibangun dengan Laravel, Inertia.js, dan React.

---

## Tech Stack

| Layer | Teknologi |
|---|---|
| Backend | Laravel 13 + Fortify |
| Frontend | React 19 + TypeScript |
| SSR Bridge | Inertia.js |
| Styling | Tailwind CSS v4 |
| Database | SQLite (dapat diganti MySQL/PostgreSQL) |
| Build Tool | Vite |

---

## Fitur

### Halaman Publik (`/`)
- **Home** — Hero slider 3 slide otomatis, seksi tentang usaha, promo slider 4 slide, tombol pesan via GoFood / GrabFood / ShopeeFood
- **Katalog Menu** — Grid 4 kolom berisi gambar, nama, dan deskripsi menu
- **Kontak Kerja Sama** — Nomor WhatsApp (klik langsung buka WA), email, alamat, dan embed Google Maps
- **Kritik & Saran** — Form pengiriman pesan tanpa perlu login

### Panel Admin (`/kelola-pcj`)
Diproteksi autentikasi. URL sengaja tidak mencolok agar tidak mudah ditemukan pengunjung biasa.

| Menu | Fungsi |
|---|---|
| Dashboard | Statistik ringkas (total pesan, pesan belum dibaca, total menu) |
| Hero Slider | Tambah / edit / hapus slide beserta upload gambar |
| Promo Slider | Tambah / edit / hapus promo beserta upload gambar |
| Tentang Usaha | Edit judul, deskripsi, dan gambar seksi tentang |
| Katalog Menu | Tambah / edit / hapus item menu beserta upload gambar |
| Kontak | Edit nomor WA, email, alamat, dan iframe Google Maps |
| Kritik & Saran | Lihat semua pesan masuk, tandai dibaca, balas via Gmail, hapus |

---

## Instalasi

### Prasyarat
- PHP >= 8.2
- Composer
- Node.js >= 18
- NPM >= 9

### Langkah

**1. Clone & install dependensi**
```bash
git clone <repo-url>
cd pisangcrispyjuwara-web

composer install
npm install
```

**2. Konfigurasi environment**
```bash
cp .env.example .env
php artisan key:generate
```

Edit `.env` sesuai kebutuhan. Untuk SQLite (default), pastikan file database ada:
```bash
touch database/database.sqlite
```

**3. Migrasi & seed data awal**
```bash
php artisan migrate --seed
```

Perintah ini akan membuat semua tabel dan mengisi data contoh termasuk akun admin.

**4. Buat symlink storage**
```bash
php artisan storage:link
```

**5. Build frontend**
```bash
npm run build
```

**6. Jalankan server**
```bash
php artisan serve
```

Buka `http://localhost:8000`

---

## Akun Admin Default

| Field | Value |
|---|---|
| Email | `admin@pisangcrispyjuwara.com` |
| Password | `password` |
| URL Admin | `/kelola-pcj` |

> **Penting:** Ganti password setelah pertama kali login melalui menu Settings.

---

## Struktur Direktori Penting

```
app/
├── Http/Controllers/
│   ├── HomeController.php          # Halaman publik & form kritik saran
│   └── Admin/                      # Semua controller panel admin
├── Models/                         # HeroSlide, PromoSlide, AboutContent,
│                                   # MenuItem, ContactInfo, Feedback

resources/js/
├── pages/
│   ├── welcome.tsx                 # Halaman utama publik (single page)
│   └── admin/                      # Semua halaman panel admin
├── layouts/
│   └── admin-layout.tsx            # Layout sidebar panel admin

routes/
└── web.php                         # Semua route publik & admin (/kelola-pcj)

database/
└── migrations/                     # Tabel hero_slides, promo_slides,
                                    # about_content, menu_items,
                                    # contact_info, feedbacks
```

---

## Upload Gambar

Gambar yang diupload disimpan di `storage/app/public/` dan diakses via `/storage/`. Pastikan `php artisan storage:link` sudah dijalankan.

| Konten | Folder |
|---|---|
| Hero Slider | `storage/app/public/hero/` |
| Promo Slider | `storage/app/public/promo/` |
| Tentang Usaha | `storage/app/public/about/` |
| Katalog Menu | `storage/app/public/menu/` |

---

## Development

Jalankan Vite dev server untuk hot reload:
```bash
npm run dev
```

Lalu di terminal lain:
```bash
php artisan serve
```

---

## Sosial Media

- TikTok: [@pisangcrispyjuwara](https://www.tiktok.com/@pisangcrispyjuwara)
- Instagram: [@pisangcrispyjuwara](https://www.instagram.com/pisangcrispyjuwara)
