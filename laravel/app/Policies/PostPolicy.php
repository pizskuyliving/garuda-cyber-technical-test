<?php

namespace App\Policies;

use App\Models\Post;
use App\Models\User;

/**
 * Policy = kumpulan aturan "siapa boleh melakukan apa" untuk satu model.
 * Laravel otomatis menemukan policy ini untuk model Post
 * karena namanya mengikuti pola App\Policies\{Model}Policy.
 */
class PostPolicy
{
    /**
     * Hanya pemilik post yang boleh mengedit.
     */
    public function update(User $user, Post $post): bool
    {
        return $user->id === $post->user_id;
    }

    /**
     * Hanya pemilik post yang boleh menghapus.
     */
    public function delete(User $user, Post $post): bool
    {
        return $user->id === $post->user_id;
    }
}
