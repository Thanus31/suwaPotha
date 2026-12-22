<?php

declare(strict_types=1);

use App\Domain\Identity\Enums\Language;
use App\Domain\Identity\Models\User;
use Illuminate\Support\Str;

it('stores users with a UUIDv7 key and an Argon2id password', function (): void {
    $user = User::factory()->create()->refresh();

    expect(Str::isUuid($user->id, 7))->toBeTrue()
        ->and($user->language)->toBe(Language::Sinhala)
        ->and(password_get_info($user->password)['algoName'])->toBe('argon2id');
});

it('issues Sanctum tokens to users with UUID keys', function (): void {
    $user = User::factory()->create();

    $user->createToken('test phone');

    expect($user->tokens()->count())->toBe(1);
});
