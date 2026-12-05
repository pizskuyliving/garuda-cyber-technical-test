<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AuthTest extends TestCase
{
    use RefreshDatabase;

    public function test_user_can_register(): void
    {
        $response = $this->postJson('/api/register', [
            'name' => 'Budi',
            'email' => 'budi@test.com',
            'password' => 'rahasia123',
            'password_confirmation' => 'rahasia123',
        ]);

        $response->assertStatus(201)
            ->assertJsonStructure(['user' => ['id', 'name', 'email'], 'token']);

        $this->assertDatabaseHas('users', ['email' => 'budi@test.com']);
    }

    public function test_register_fails_with_invalid_data(): void
    {
        $this->postJson('/api/register', [])
            ->assertStatus(422)
            ->assertJsonValidationErrors(['name', 'email', 'password']);
    }

    public function test_register_fails_with_duplicate_email(): void
    {
        User::factory()->create(['email' => 'budi@test.com']);

        $this->postJson('/api/register', [
            'name' => 'Budi 2',
            'email' => 'budi@test.com',
            'password' => 'rahasia123',
            'password_confirmation' => 'rahasia123',
        ])->assertStatus(422)->assertJsonValidationErrors(['email']);
    }

    public function test_user_can_login_and_get_token(): void
    {
        User::factory()->create([
            'email' => 'budi@test.com',
            'password' => 'rahasia123',
        ]);

        $this->postJson('/api/login', [
            'email' => 'budi@test.com',
            'password' => 'rahasia123',
        ])->assertOk()->assertJsonStructure(['token']);
    }

    public function test_login_fails_with_wrong_password(): void
    {
        User::factory()->create([
            'email' => 'budi@test.com',
            'password' => 'rahasia123',
        ]);

        $this->postJson('/api/login', [
            'email' => 'budi@test.com',
            'password' => 'salah',
        ])->assertStatus(401);
    }

    public function test_user_can_logout_and_token_is_deleted(): void
    {
        $user = User::factory()->create();
        $token = $user->createToken('test')->plainTextToken;

        $this->withHeader('Authorization', "Bearer {$token}")
            ->postJson('/api/logout')
            ->assertOk();

        $this->assertCount(0, $user->tokens()->get());
    }

    public function test_protected_route_requires_token(): void
    {
        $this->getJson('/api/user')->assertStatus(401);
    }

    public function test_protected_route_returns_json_401_without_accept_header(): void
    {
        // Klien seperti curl/browser tidak mengirim Accept: application/json.
        $this->get('/api/posts')
            ->assertStatus(401)
            ->assertJson(['message' => 'Unauthenticated.']);
    }
}
