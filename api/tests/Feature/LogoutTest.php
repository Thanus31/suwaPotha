<?php

declare(strict_types=1);

use App\Domain\Identity\Models\User;

it('cancels only the key that was used', function (): void {
    $user = User::factory()->create();
    $phoneKey = $user->createToken('Amma phone')->plainTextToken;
    $user->createToken('Amma tablet');

    $this->withToken($phoneKey)->postJson('/api/v1/auth/logout')->assertNoContent();

    expect($user->tokens()->pluck('name')->all())->toBe(['Amma tablet']);
});

it('refuses a person without a key', function (): void {
    $this->postJson('/api/v1/auth/logout')->assertUnauthorized();
});
