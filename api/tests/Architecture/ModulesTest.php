<?php

declare(strict_types=1);

$modules = ['Identity', 'Care', 'Medication', 'Records', 'Sharing', 'Sync'];

arch('all application code uses strict types')
    ->expect('App')
    ->toUseStrictTypes();

arch('no debugging calls are left behind')
    ->expect(['dd', 'dump', 'ray', 'var_dump'])
    ->not->toBeUsed();

arch('domain code does not know about HTTP')
    ->expect('App\Domain')
    ->not->toUse('App\Http');

// Modules talk to each other through Actions or events, never through models.
foreach ($modules as $module) {
    $otherModels = array_map(
        fn (string $other): string => "App\\Domain\\{$other}\\Models",
        array_values(array_diff($modules, [$module])),
    );

    arch("{$module} does not use another module's models")
        ->expect("App\\Domain\\{$module}")
        ->not->toUse($otherModels);
}
