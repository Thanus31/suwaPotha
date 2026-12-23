<?php

declare(strict_types=1);

namespace App\Http\Api\V1\Controllers;

use App\Domain\Identity\Actions\SignIn;
use App\Http\Api\V1\Requests\LoginRequest;
use Illuminate\Http\JsonResponse;

final class LoginController
{
    public function __invoke(LoginRequest $request, SignIn $signIn): JsonResponse
    {
        $token = $signIn->handle(
            $request->string('email')->toString(),
            $request->string('password')->toString(),
            $request->string('device_name')->toString(),
        );

        return new JsonResponse(['data' => ['token' => $token]]);
    }
}
