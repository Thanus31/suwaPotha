# SuwaPotha

A mobile app that keeps a family's clinic records, medicines and appointments together, and works without internet.

- [Project workplan](docs/SuwaPotha%20project%20workplan.md): scope, architecture, standards and sprints
- [App design](docs/SuwaPotha%20app%20design.html): screens and style guide (open in a browser)

| Folder | Contents |
| --- | --- |
| `api/` | Laravel 13 API, split into modules under `app/Domain` |
| `mobile/` | Expo SDK 58 app, split into `src/features` and `src/shared` |
| `infra/` | Files used by `compose.yaml` for local services |

Use made-up patient data only.

## API

Needs Docker. PHP is not required on your computer. From the repository root:

```sh
cp api/.env.example api/.env
docker compose build
docker compose run --rm api composer install
docker compose run --rm api php artisan key:generate
docker compose run --rm api php artisan migrate --seed
docker compose up -d
```

| Address | What |
| --- | --- |
| http://localhost:8000/api/v1/status | API |
| http://localhost:8000/docs/api | API documents |
| http://localhost:8000/horizon | Queue dashboard |
| http://localhost:8025 | Emails sent by the app |
| localhost:54320 | PostgreSQL |

Checks, each run as `docker compose run --rm api composer <name>`: `lint`, `fix`, `analyse`, `test`.

`vendor` lives in a Docker volume, so run `composer install` again after pulling changes to `composer.lock`. Also run it in `api/` with `--ignore-platform-req=ext-pcntl --ignore-platform-req=ext-posix` if you want editor completion on Windows.

## Mobile

Needs Node 24 (see `.nvmrc`) and pnpm 12. From `mobile/`:

```sh
pnpm install
cp .env.example .env.local   # set the API address for your phone or emulator
pnpm start
```

The app uses SQLCipher, so **Expo Go does not work**. Install a development build first, either with `pnpm dlx eas-cli build --profile development --platform android` (needs an Expo account) or with `pnpm android` (needs Android Studio).

Checks: `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm format:check`.

## When the API changes

```sh
docker compose run --rm api composer openapi   # updates api/openapi.json
cd mobile && pnpm api:types                    # updates the app's types
```

When `mobile/src/shared/db/schema.ts` changes, run `pnpm db:generate` to create the migration.
