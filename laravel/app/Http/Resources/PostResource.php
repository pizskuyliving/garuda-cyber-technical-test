<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * API Resource = "cetakan" bentuk JSON yang dikirim ke client.
 * Kita yang menentukan field apa saja yang tampil, jadi data sensitif
 * tidak bocor dan formatnya konsisten di semua endpoint.
 */
class PostResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'content' => $this->content,
            'author' => [
                'id' => $this->user->id,
                'name' => $this->user->name,
            ],
            // Memudahkan frontend menampilkan tombol Edit/Hapus hanya untuk pemilik.
            'is_owner' => $request->user()?->id === $this->user_id,
            'created_at' => $this->created_at,
            'updated_at' => $this->updated_at,
        ];
    }
}
