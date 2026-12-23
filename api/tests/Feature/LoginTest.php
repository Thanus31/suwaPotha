<?php

declare(strict_types=1);

use App\Domain\Identity\Models\User;

it('gives a key when the password is right', function (): void {
    $user = User::factory()->create(['email' => 'amma@example.com']);

    $this->postJson('/api/v1/auth/login', [
        'email' => 'AMMA@example.com',
        'password' => 'password',
        'device_name' => 'Amma phone',
    ])
        ->assertOk()
        ->assertJsonStructure(['data' => ['token']]);

    expect($user->tokens()->count())->toBe(1);
});

it('refuses a wrong password', function (): void {
    $user = User::factory()->create(['email' => 'amma@example.com']);

    $this->postJson('/api/v1/auth/login', [
        'email' => 'amma@example.com',
        'password' => 'wrong-password',
        'device_name' => 'Amma phone',
    ])->assertUnauthorized();

    expect($user->tokens()->count())->toBe(0);
});

it('closes the door after 10 tries', function (): void {
    $wrong = [
        'email' => 'nobody@example.com',
        'password' => 'wrong-password',
        'device_name' => 'Amma phone',
    ];

    for ($try = 1; $try <= 10; $try++) {
        $this->postJson('/api/v1/auth/login', $wrong)->assertUnauthorized();
    }

    $this->postJson('/api/v1/auth/login', $wrong)->assertTooManyRequests();
});
