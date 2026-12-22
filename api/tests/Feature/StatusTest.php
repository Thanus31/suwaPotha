<?php

declare(strict_types=1);

it('reports that the API is reachable', function (): void {
    $this->getJson('/api/v1/status')
        ->assertOk()
        ->assertExactJson(['status' => 'ok', 'app' => 'SuwaPotha']);
});
