<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

/**
 * Data demo: 2 user + 25 post. Idempoten, dan tanpa Faker
 * agar tetap berjalan di image Docker (composer --no-dev).
 */
class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $budi = User::firstOrCreate(
            ['email' => 'budi@test.com'],
            ['name' => 'Budi', 'password' => 'rahasia123'],
        );

        $ani = User::firstOrCreate(
            ['email' => 'ani@test.com'],
            ['name' => 'Ani', 'password' => 'rahasia123'],
        );

        if ($budi->posts()->exists() || $ani->posts()->exists()) {
            return;
        }

        foreach (range(1, 25) as $i) {
            $author = $i % 2 === 0 ? $ani : $budi;

            $author->posts()->create([
                'title' => "Post contoh #{$i} oleh {$author->name}",
                'content' => "Ini adalah isi post contoh nomor {$i}.\n\nDibuat oleh seeder untuk mendemokan pagination (10 post per halaman) dan aturan bahwa hanya pemilik yang boleh mengedit atau menghapus post.",
            ]);
        }
    }
}
