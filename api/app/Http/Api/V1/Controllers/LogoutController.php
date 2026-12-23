<?php

declare(strict_types=1);

namespace App\Http\Api\V1\Controllers;

use App\Domain\Identity\Actions\SignOut;
use App\Domain\Identity\Models\User;
use Illuminate\Container\Attributes\CurrentUser;
use Illuminate\Http\Response;

final class LogoutController
{
    public function __invoke(#[CurrentUser] User $user, SignOut $signOut): Response
    {
        $signOut->handle($user);

        return new Response(status: 204);
    }
}
