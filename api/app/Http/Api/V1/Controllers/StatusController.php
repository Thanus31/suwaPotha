<?php

declare(strict_types=1);

namespace App\Http\Api\V1\Controllers;

use Illuminate\Http\JsonResponse;

final class StatusController
{
    /**
     * Confirm that the API is reachable.
     */
    public function __invoke(): JsonResponse
    {
        return new JsonResponse(['status' => 'ok', 'app' => 'SuwaPotha']);
    }
}
