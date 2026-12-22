<?php

declare(strict_types=1);

namespace App\Providers;

use App\Domain\Identity\Models\User;
use Illuminate\Support\Facades\Gate;
use Laravel\Horizon\HorizonApplicationServiceProvider;

final class HorizonServiceProvider extends HorizonApplicationServiceProvider
{
    /**
     * Register the Horizon gate.
     *
     * This gate determines who can access Horizon in non-local environments.
     */
    protected function gate(): void
    {
        // Nobody outside local until an operator role exists.
        Gate::define('viewHorizon', fn (?User $user = null): bool => false);
    }
}
