# Garuda Posts — Technical Test PT Garuda Cyber Indonesia

Aplikasi web sederhana dengan **Authentication** (Sign Up, Sign In, Sign Out) dan **Post Management (CRUD)** dengan pagination.

- **Backend:** Laravel 13 (REST API) + Laravel Sanctum (token-based auth) + PostgreSQL
- **Frontend:** Next.js 16 (App Router) + Tailwind CSS 4 + DaisyUI 5

## Struktur Repository

```
.
├── laravel/                              # Backend REST API
├── nextjs/                               # Frontend (App Router + DaisyUI)
├── docker-compose.yml                    # Menjalankan seluruh stack sekaligus (bonus)
└── garuda-api.postman_collection.json    # Koleksi Postman untuk mencoba API
```

---

## Cara Menjalankan

### Opsi A — Docker Compose (paling mudah)

Prasyarat: Docker Desktop.

```bash
docker compose up --build
```

| Service    | URL                          |
| ---------- | ---------------------------- |
| Frontend   | http://localhost:3000        |
| API        | http://localhost:8000/api    |
| PostgreSQL | localhost:5432 (internal)    |

Migration dan seeder dijalankan otomatis saat container Laravel start. Hentikan dengan `Ctrl+C`, hapus data dengan `docker compose down -v`.

### Opsi B — Manual

Prasyarat: PHP 8.3+ (ekstensi `pdo_pgsql`), Composer, Node.js 20+, PostgreSQL.

**1. Backend (Laravel)**

```bash
cd laravel
composer install
cp .env.example .env           # isi DB_PASSWORD sesuai PostgreSQL kamu
php artisan key:generate
# buat database kosong bernama garuda_test di PostgreSQL
php artisan migrate --seed     # --seed: isi data contoh
php artisan serve              # http://127.0.0.1:8000
```

**2. Frontend (Next.js)**

```bash
cd nextjs
npm install
cp .env.example .env.local     # API_URL=http://127.0.0.1:8000/api
npm run dev                    # http://localhost:3000
```

### Akun Demo (dari seeder)

| Email           | Password     |
| --------------- | ------------ |
| `budi@test.com` | `rahasia123` |
| `ani@test.com`  | `rahasia123` |

Seeder membuat 25 post (3 halaman) milik Budi dan Ani secara bergantian, sehingga pagination dan aturan "hanya pemilik yang boleh edit/hapus" bisa langsung dicoba.

### Menjalankan Test (Laravel)

```bash
cd laravel
php artisan test
```

Feature test memakai SQLite in-memory (lihat `phpunit.xml`), jadi tidak menyentuh database development. Mencakup register/login/logout, validasi 422, akses tanpa token 401, pagination, 404, serta update/delete oleh pemilik (200) dan bukan pemilik (403).

---

## Dokumentasi API

Base URL: `http://localhost:8000/api`. Kirim header `Accept: application/json`; endpoint terlindungi butuh `Authorization: Bearer <token>`.

| Method | Endpoint        | Auth | Keterangan                                  | Status sukses |
| ------ | --------------- | ---- | ------------------------------------------- | ------------- |
| POST   | `/register`     | -    | Registrasi, mengembalikan token             | 201           |
| POST   | `/login`        | -    | Login, mengembalikan token                  | 200           |
| POST   | `/logout`       | ✔    | Menghapus token yang sedang dipakai         | 200           |
| GET    | `/user`         | ✔    | Data user yang sedang login                 | 200           |
| GET    | `/posts?page=N` | ✔    | Daftar post, **10 per halaman** (server-side) | 200         |
| POST   | `/posts`        | ✔    | Membuat post                                | 201           |
| GET    | `/posts/{id}`   | ✔    | Detail post                                 | 200           |
| PUT    | `/posts/{id}`   | ✔    | Mengedit post (**hanya pemilik**)           | 200           |
| DELETE | `/posts/{id}`   | ✔    | Menghapus post (**hanya pemilik**)          | 200           |

Status error: **401** tanpa/invalid token atau password salah, **403** bukan pemilik post, **404** data tidak ada, **422** validasi gagal (beserta `errors` per field).

Contoh respons daftar post:

```json
{
  "data": [
    {
      "id": 1,
      "title": "Post pertama",
      "content": "Halo dunia",
      "author": { "id": 1, "name": "Budi" },
      "is_owner": true,
      "created_at": "2026-12-01T10:32:20.000000Z",
      "updated_at": "2026-12-01T10:32:20.000000Z"
    }
  ],
  "links": { "first": "...", "last": "...", "prev": null, "next": null },
  "meta": { "current_page": 1, "last_page": 1, "per_page": 10, "total": 1 }
}
```

Import `garuda-api.postman_collection.json` ke Postman untuk mencoba semua endpoint. Token otomatis tersimpan setelah request Register/Login.

---

## Catatan Teknis & Keputusan Desain

### Backend (Laravel)

- **Sanctum personal access token.** Login/register mengembalikan token; logout menghapus token yang sedang dipakai (`currentAccessToken()->delete()`), sehingga token itu langsung tidak berlaku.
- **Form Request** (`StorePostRequest`, `UpdatePostRequest`) memisahkan validasi dari controller; data tidak valid otomatis dibalas 422.
- **Policy** (`PostPolicy`) memusatkan aturan kepemilikan. `UpdatePostRequest::authorize()` memanggil policy **sebelum** validasi, sehingga non-pemilik langsung mendapat 403. Delete memakai `Gate::authorize()`.
- **API Resource** (`PostResource`) menentukan bentuk JSON secara konsisten dan menambahkan `is_owner` agar frontend bisa menyembunyikan tombol Edit/Hapus (keamanan tetap ditegakkan backend).
- **Proteksi mass assignment.** `user_id` tidak ada di `$fillable`; post dibuat lewat `$request->user()->posts()->create(...)`, sehingga pemilik selalu diambil dari token, bukan dari input (ada test-nya).
- **Pagination server-side** dengan `paginate(10)` + eager loading `with('user')` untuk menghindari N+1 query.
- **Respons error JSON yang rapi.** Semua request `api/*` dirender sebagai JSON; 404 dibalas `{"message": "Data tidak ditemukan"}` tanpa membocorkan detail internal.
- **Foreign key** `posts.user_id` dengan `cascadeOnDelete()`.

### Frontend (Next.js)

- **Token disimpan di cookie `httpOnly`**, bukan `localStorage`, sehingga tidak bisa dibaca JavaScript di browser (mitigasi XSS).
- **Pola Backend-for-Frontend.** Browser tidak memanggil Laravel langsung. Server Components & Server Actions di Next.js membaca cookie lalu memanggil API dengan header `Bearer` (`lib/api.ts`). Token tidak pernah terekspos ke client dan tidak perlu konfigurasi CORS.
- **Server Actions + `useActionState`** untuk form login, register, create, dan edit; pesan error 422 dari Laravel ditampilkan per field.
- **`proxy.ts`** (pengganti middleware di Next.js 16) melakukan redirect cepat: belum login → `/login`, sudah login → `/posts`. Jika token kedaluwarsa (API 401), route `/auth/clear` menghapus cookie lalu mengarahkan ke login.
- **Status code dipetakan ke UI**: 401 → login, 403 → pesan "tidak berhak", 404 → halaman Not Found.
- **`cacheComponents` dinonaktifkan** karena seluruh halaman bergantung pada user yang login, sehingga dirender per request dengan `fetch(..., { cache: "no-store" })`.
- **DaisyUI** dipakai apa adanya (navbar, card, fieldset/input, alert, join untuk pagination, loading spinner).

### Halaman Frontend

| Route               | Keterangan                                         |
| ------------------- | -------------------------------------------------- |
| `/register`         | Sign Up                                            |
| `/login`            | Sign In                                            |
| `/posts?page=N`     | Daftar post + pagination                           |
| `/posts/new`        | Buat post                                          |
| `/posts/{id}`       | Detail post (tombol Edit/Hapus untuk pemilik)      |
| `/posts/{id}/edit`  | Edit post (hanya pemilik)                          |
