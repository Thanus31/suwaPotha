<?php

declare(strict_types=1);

use App\Domain\Identity\Models\User;
use Illuminate\Support\Facades\Http;

beforeEach(function (): void {
    // Pretend the stolen-password list is empty, so tests work without internet.
    Http::fake(['api.pwnedpasswords.com/*' => Http::response('')]);
});

it('signs up a new user', function (): void {
    $this->postJson('/api/v1/auth/register', [
        'email' => 'amma@example.com',
        'password' => 'purple-tea-river-kite-92',
        'language' => 'si',
    ])
        ->assertCreated()
        ->assertJsonPath('data.email', 'amma@example.com')
        ->assertJsonMissingPath('data.password');

    expect(User::where('email', 'amma@example.com')->exists())->toBeTrue();
});

it('refuses an email that is already used', function (): void {
    User::factory()->create(['email' => 'amma@example.com']);

    $this->postJson('/api/v1/auth/register', [
        'email' => 'amma@example.com',
        'password' => 'purple-tea-river-kite-92',
        'language' => 'si',
    ])->assertJsonValidationErrors('email');
});

it('refuses a short password', function (): void {
    $this->postJson('/api/v1/auth/register', [
        'email' => 'amma@example.com',
        'password' => 'short',
        'language' => 'si',
    ])->assertJsonValidationErrors('password');
});

it('treats capital letters in an email as the same email', function (): void {
    User::factory()->create(['email' => 'amma@example.com']);

    $this->postJson('/api/v1/auth/register', [
        'email' => 'AMMA@Example.com',
        'password' => 'purple-tea-river-kite-92',
        'language' => 'si',
    ])->assertJsonValidationErrors('email');
});
