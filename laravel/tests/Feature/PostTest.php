<?php

namespace Tests\Feature;

use App\Models\Post;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class PostTest extends TestCase
{
    use RefreshDatabase;

    public function test_guest_cannot_access_posts(): void
    {
        $this->getJson('/api/posts')->assertStatus(401);
        $this->postJson('/api/posts', [])->assertStatus(401);
    }

    public function test_posts_are_paginated_10_per_page(): void
    {
        Sanctum::actingAs(User::factory()->create()); // login sebagai user ini
        Post::factory()->count(15)->create();

        $this->getJson('/api/posts')
            ->assertOk()
            ->assertJsonCount(10, 'data')
            ->assertJsonPath('meta.total', 15)
            ->assertJsonPath('meta.last_page', 2);

        $this->getJson('/api/posts?page=2')
            ->assertOk()
            ->assertJsonCount(5, 'data');
    }

    public function test_user_can_create_post(): void
    {
        $user = User::factory()->create();
        Sanctum::actingAs($user);

        $this->postJson('/api/posts', [
            'title' => 'Judul',
            'content' => 'Isi',
        ])->assertStatus(201)
            ->assertJsonPath('data.title', 'Judul')
            ->assertJsonPath('data.author.id', $user->id);

        $this->assertDatabaseHas('posts', ['title' => 'Judul', 'user_id' => $user->id]);
    }

    public function test_create_post_validation(): void
    {
        Sanctum::actingAs(User::factory()->create());

        $this->postJson('/api/posts', [])
            ->assertStatus(422)
            ->assertJsonValidationErrors(['title', 'content']);
    }

    public function test_user_cannot_set_user_id_manually(): void
    {
        $me = User::factory()->create();
        $other = User::factory()->create();
        Sanctum::actingAs($me);

        $this->postJson('/api/posts', [
            'title' => 'Judul',
            'content' => 'Isi',
            'user_id' => $other->id, // dicoba dipalsukan
        ])->assertStatus(201);

        $this->assertDatabaseHas('posts', ['title' => 'Judul', 'user_id' => $me->id]);
    }

    public function test_user_can_view_post_detail(): void
    {
        Sanctum::actingAs(User::factory()->create());
        $post = Post::factory()->create();

        $this->getJson("/api/posts/{$post->id}")
            ->assertOk()
            ->assertJsonPath('data.id', $post->id);
    }

    public function test_missing_post_returns_404(): void
    {
        Sanctum::actingAs(User::factory()->create());

        $this->getJson('/api/posts/999')->assertStatus(404);
    }

    public function test_owner_can_update_post(): void
    {
        $post = Post::factory()->create();
        Sanctum::actingAs($post->user);

        $this->putJson("/api/posts/{$post->id}", [
            'title' => 'Judul baru',
            'content' => 'Isi baru',
        ])->assertOk()->assertJsonPath('data.title', 'Judul baru');
    }

    public function test_non_owner_cannot_update_post(): void
    {
        $post = Post::factory()->create();
        Sanctum::actingAs(User::factory()->create()); // user lain

        $this->putJson("/api/posts/{$post->id}", [
            'title' => 'Dibajak',
            'content' => 'Dibajak',
        ])->assertStatus(403);

        $this->assertDatabaseMissing('posts', ['title' => 'Dibajak']);
    }

    public function test_owner_can_delete_post(): void
    {
        $post = Post::factory()->create();
        Sanctum::actingAs($post->user);

        $this->deleteJson("/api/posts/{$post->id}")->assertOk();

        $this->assertDatabaseMissing('posts', ['id' => $post->id]);
    }

    public function test_non_owner_cannot_delete_post(): void
    {
        $post = Post::factory()->create();
        Sanctum::actingAs(User::factory()->create());

        $this->deleteJson("/api/posts/{$post->id}")->assertStatus(403);

        $this->assertDatabaseHas('posts', ['id' => $post->id]);
    }
}
