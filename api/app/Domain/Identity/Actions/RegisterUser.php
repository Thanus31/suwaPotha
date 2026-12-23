<?php

declare(strict_types=1);

namespace App\Domain\Identity\Actions;

use App\Domain\Identity\Enums\Language;
use App\Domain\Identity\Models\User;

final class RegisterUser
{
    public function handle(string $email, string $password, Language $language): User
    {
        return User::create([
            'email' => $email,
            'password' => $password,
            'language' => $language,
        ]);
    }
}
