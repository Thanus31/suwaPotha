<?php

declare(strict_types=1);

namespace App\Domain\Identity\Actions;

use App\Domain\Identity\Models\User;
use Illuminate\Auth\AuthenticationException;
use Illuminate\Support\Facades\Hash;

final class SignIn
{
    public function handle(string $email, string $password, string $deviceName): string
    {
        $user = User::where('email', $email)->first();

        if ($user === null || ! Hash::check($password, $user->password)) {
            throw new AuthenticationException('Wrong email or password.');
        }

        return $user->createToken($deviceName)->plainTextToken;
    }
}
