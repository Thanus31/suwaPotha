<?php

declare(strict_types=1);

namespace App\Http\Api\V1\Controllers;

use App\Domain\Identity\Actions\RegisterUser;
use App\Domain\Identity\Enums\Language;
use App\Http\Api\V1\Requests\RegisterRequest;
use App\Http\Api\V1\Resources\UserResource;
use Illuminate\Http\JsonResponse;

final class RegisterController
{
    public function __invoke(RegisterRequest $request, RegisterUser $registerUser): JsonResponse
    {
        $user = $registerUser->handle(
            $request->string('email')->toString(),
            $request->string('password')->toString(),
            Language::from($request->string('language')->toString()),
        );

        return UserResource::make($user)->response()->setStatusCode(201);
    }
}
