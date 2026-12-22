# SuwaPotha project workplan

Dec 22, 2026 · @Thanush

## Overview

SuwaPotha is a mobile app that keeps a family’s clinic records, medicines and appointments together, and works without internet. Two part-time developers can take it from an empty repository to a public beta in 18 weeks, from 4 January to 7 May 2027.

**The problem.** Many Sri Lankan clinic patients manage long-term conditions with paper books. Records get lost, doses get missed, and the relative who helps often lives elsewhere.

**The product.** A caregiver sets up a profile for a parent, scans the clinic book, and adds medicines and clinic dates. The phone reminds the parent. At the clinic, a temporary QR code shows the doctor a one-page summary.

**Planning assumptions**

- Two developers, 15 hours a week each: 60 hours per two-week sprint, with up to 48 planned and the rest kept as buffer.
- Working alone at the same pace, expect about twice the calendar time, or cut the scope to the “Must” features.
- Only made-up patient data is used until the security and privacy checks in Sprint 7 pass.

**Outside the scope.** The app does not diagnose, suggest doses, check drug interactions, book doctors or connect to hospital systems. It records what the doctor wrote.

## Requirements

The first release serves three people: the patient, the caregiver and the doctor who reads the summary.

| User | Needs | Access |
| --- | --- | --- |
| Patient, often older | Large text, clear reminders, one-tap “Taken” | Own profile |
| Caregiver | Manage several relatives, see missed doses | Profiles they own or were invited to |
| Doctor | Read a summary in under a minute, no account | One summary, until the QR code expires |

### Features

| ID | Feature | Priority | Sprint |
| --- | --- | --- | --- |
| F1 | Sign up, sign in, app lock, consent | Must | 1 |
| F2 | Family profiles, roles and invitations | Must | 2 |
| F3 | Medicines, reminders and dose log | Must | 3 |
| F4 | Offline use and sync | Must | 4 |
| F5 | Scan and store clinic documents | Must | 5 |
| F6 | Appointments and “what to bring” list | Should | 5 |
| F7 | One-page summary shared by QR code | Must | 6 |
| F8 | Missed-dose alert to the caregiver | Should | 6 |
| F9 | Data export and account deletion | Must | 7 |
| F10 | Sinhala, Tamil and English | Must | 1 onward |

Reading text from scanned prescriptions, blood pressure and sugar charts, and SMS reminders are left for a later version.

### Quality targets

| Quality | Target for the first release |
| --- | --- |
| Speed | Home screen usable within 3 seconds on a low-cost Android phone |
| API response | 95% of requests under 400 ms, not counting file uploads |
| Offline | Every “Must” feature except sign-in, invitations and sharing works without internet |
| Reliability | At least 99.5% of sessions free of crashes |
| Accessibility | WCAG 2.2 AA contrast and labels; usable at 200% text size |
| Recovery | Lose at most 24 hours of server data; restore within 4 hours |

## Technology

Build on Expo SDK 58 and Laravel 13, both stable releases as of December 2026. SDK 59 is still in beta, so consider that upgrade only after the public beta.

### Mobile app

| Need | Choice | Why |
| --- | --- | --- |
| Framework | [Expo SDK 58](https://expo.dev/changelog/sdk-58.md) with React Native 0.88 | One codebase for Android and iOS |
| Language | TypeScript, strict mode | Catches mistakes before the app runs |
| Tooling | Node.js 24.3 or newer on the 24 line, pnpm | Supported by SDK 58 |
| Navigation | Expo Router | Screens follow the folder structure |
| Server data | TanStack Query | Handles loading, errors and retries |
| App state | Zustand | Small; used only for session and interface state |
| Local database | expo-sqlite with SQLCipher, Drizzle ORM | Encrypted, typed offline storage |
| Secrets | expo-secure-store | Keeps tokens and keys in the phone’s secure storage |
| Forms | React Hook Form and Zod | One schema for validation and types |
| Languages | i18next and expo-localization | Sinhala, Tamil and English |
| Reminders | expo-notifications | Local reminders work offline |
| Tests | Jest, React Native Testing Library, Maestro | Unit, screen and full-flow tests |

SQLCipher [does not work in Expo Go](https://docs.expo.dev/versions/latest/sdk/sqlite/), so use a development build from the first day. On startup, run `PRAGMA cipher_version` and stop if it returns nothing; otherwise the database could be saved unencrypted without any error.

### Backend

| Need | Choice | Why |
| --- | --- | --- |
| Framework | [Laravel 13](https://laravel.com/docs/13.x/releases.md) on PHP 8.4 | Security fixes until March 2028 |
| Sign-in | Laravel Sanctum | Simple tokens that can be cancelled per device |
| Database | PostgreSQL | Reliable, with strong constraints |
| Queue and cache | Redis with Laravel Horizon | Background jobs you can monitor |
| Files | Private S3-compatible storage | Documents never sit on the web server |
| API documents | OpenAPI, generated by Scramble | Also generates the mobile API types |
| Tests | Pest | Clear feature and access tests |
| Code checks | Laravel Pint, Larastan | Formatting and static analysis |

### Delivery

Use GitHub with GitHub Actions, Docker Compose for local work, EAS Build for app builds, Sentry for crashes with health data removed, and Figma for design.

## Architecture

The backend is a modular monolith: one Laravel application, split into modules with clear borders. It gives a small team clean separation without the cost of running microservices.

*Diagram: Only the Laravel API touches stored data; the phone keeps an encrypted copy (System architecture · phone, API and services)*

+ Phone app: React Native and Expo
  + Screens · Expo Router, shared · design components
  + Features · Medicines, sync, · documents, sharing
  + Local store · Encrypted SQLite, · key in SecureStore
+ Doctor browser · Opens one summary · from a QR code that · expires. No account.
+ Laravel API: one application, separate modules
  + HTTP layer · Checks sign-in, input and · permission
  + Domain modules · Identity, care, medication, · documents, sharing
  + Queue workers · File checks, alerts, exports, · clean-up jobs
+ PostgreSQL · Records, sensitive · fields encrypted
+ Redis · Queues, cache, · rate limits
+ Private storage · Documents, never · public
+ Push service · Alerts with no · health details
+ Screens → Features
+ Features → Local store
+ Phone app: React Native and Expo → Laravel API: one application, separate modules: HTTPS, /api/v1
+ Doctor browser → Laravel API: one application, separate modules: HTTPS, share page
+ HTTP layer → Domain modules
+ Domain modules → Queue workers
+ Laravel API: one application, separate modules → PostgreSQL
+ Laravel API: one application, separate modules → Redis
+ Laravel API: one application, separate modules → Private storage
+ Laravel API: one application, separate modules → Push service

Screens read from the local database, so the app opens instantly offline. A sync service exchanges changes with the API in the background.

### Backend structure

```text
api/app/
  Domain/
    Identity/      users, devices, consents
    Care/          profiles, memberships, invitations
    Medication/    medicines, schedules, dose logs
    Records/       documents, appointments
    Sharing/       summaries, share links
    Sync/          change feed, conflict rules
      each module: Actions, Data, Enums, Events, Models, Policies
  Http/Api/V1/     Controllers, Requests, Resources
  Support/         audit log, encryption, error format
```

Every request follows the same path:

1. The **Form Request** validates the input and asks the **Policy** whether this user may act.
2. The **Controller** calls one **Action** and contains no business rules.
3. The **Action** does the work in a database transaction and raises an event.
4. An **API Resource** shapes the response, so no database field leaks by accident.
5. Slow work, such as file checks and alerts, goes to the queue.

Modules call each other only through Actions or events, never by changing another module’s tables. An architecture test in Pest enforces this.

### Mobile structure

```text
mobile/src/
  app/             Expo Router files, no logic
  features/
    auth/  profiles/  medicines/  documents/
    appointments/  sharing/  settings/
      each feature: components, hooks, data, screens, tests
  shared/
    ui/            design components
    api/           typed client, generated types
    db/            schema, migrations, encryption
    sync/          outbox, pull, conflict handling
    security/      app lock, key storage
    i18n/          si, ta, en
```

A feature may import from `shared`, but never from another feature. ESLint blocks imports that break this rule.

### Offline sync

1. Each change is saved locally with a UUIDv7 made on the phone, and added to an outbox.
2. The outbox sends changes when the phone is online. An idempotency key stops duplicates if a request is repeated.
3. The phone then asks for everything changed since its last cursor, including deleted records.
4. Dose logs are only ever added, so they cannot conflict.
5. Other records carry a version number. If two people edit the same record, the API returns `409 Conflict` and the app asks which version to keep.

### Reminders

Medicine reminders are scheduled on the phone, so they work without internet. iOS keeps only 64 pending local notifications per app, so schedule the next few days and refill each time the app opens. Refill on sync too, and warn the user when reminders are about to run out.

## Data model and API

A user reaches health records only through a care membership, so one permission check protects every table.

*Diagram: Every health record belongs to one care profile (Main tables · each arrow points to the "many" side)*

+ users · email, password hash, · language
+ care\_memberships · role: owner, editor, viewer · status: invited, active
+ care\_profiles · name, birth year, blood group · allergies (encrypted)
+ devices · push token, last seen, · app version
+ consents · purpose, notice version, · given at, withdrawn at
+ audit\_logs · who, action, record, · time, device
+ medicines · name, dose text, reason · (encrypted), start, end
+ medicine\_schedules · times, weekdays, · meal note
+ dose\_logs · scheduled at, status: · taken, skipped, missed
+ documents · type, date, checksum, · storage path
+ appointments · clinic, date and time, · what to bring
+ share\_links · token hash, expires at, · opened at, revoked at
+ users → care\_memberships
+ care\_profiles → care\_memberships
+ users → devices
+ care\_profiles → documents
+ medicines → medicine\_schedules
+ medicine\_schedules → dose\_logs

Every synced table also has `id` (UUIDv7), `version`, `created_at`, `updated_at` and `deleted_at`. Store times in UTC and show them in the phone’s time zone. Encrypted fields cannot be searched on the server, so search runs on the phone.

### Main API endpoints

All paths start with `/api/v1`.

| Method and path | Purpose |
| --- | --- |
| `POST /auth/register`, `/auth/login`, `/auth/logout` | Account and session |
| `GET /devices`, `DELETE /devices/{id}` | See and sign out devices |
| `GET, POST /profiles` | List or create profiles |
| `POST /profiles/{id}/invitations` | Invite a family member |
| `GET, POST /profiles/{id}/medicines` | Medicines and schedules |
| `POST /sync/push`, `GET /sync/pull?cursor=` | Offline changes |
| `POST /profiles/{id}/documents` | Upload a document |
| `GET /documents/{id}/link` | File link that lasts 5 minutes |
| `GET, POST /profiles/{id}/appointments` | Clinic dates |
| `POST /profiles/{id}/share-links` | Create a QR code link |
| `DELETE /share-links/{id}` | Cancel a link |
| `POST /me/export`, `DELETE /me` | Export data, delete the account |

**API rules**

- Use plural nouns, `snake_case` fields and ISO 8601 dates.
- Page long lists by cursor.
- Return errors in the RFC 9457 problem format, with a stable `code` the app can translate.
- Return `404`, not `403`, when a user asks for a profile they cannot see. This hides whether it exists.
- A breaking change needs `/api/v2`.

## Security and PDPA

The [PDPA’s processing rules and controller duties start on 1 January 2027](https://www.ft.lk/front-page/Data-protection-compliance-regime-takes-effect-on-1-Jan-2027/44-795776), three days before this project begins. As of 16 November 2026, the parts on [data subject rights and penalties had no start date](https://www.themorning.lk/articles/PhpuUcbXhyWGjLWrhoGD). Build for the whole Act anyway.

This section is a design guide, not legal advice. Have a lawyer review it before real users join.

### PDPA duties and what to build

Health data and data about anyone under 16 are [special categories](https://documents.gov.lk/view/acts/2022/3/09-2022_E.pdf) under the Act, so they need stronger protection.

| Duty | Section | What to build |
| --- | --- | --- |
| Clear, provable consent | Schedules II, III | A separate consent screen in plain language, with version and time recorded |
| Withdraw consent | 14 | A switch in Settings that stops processing |
| Parent or guardian consent under 16 | Schedule II | A guardian confirmation when a child’s profile is made |
| Security measures | 10 | The controls listed below |
| Access and correction | 13, 15 | View, edit and export in the app |
| Erasure | 16 | Account and profile deletion, with a 30-day limit for backups |
| Reply to requests | 17 | A request log; [answer within one month](https://dpa.gov.lk/acts/22-2025_E_251104_201549.pdf) |
| Data Protection Officer | 20 | Check whether the final rules require one; name a privacy lead now |
| Report a breach | 23 | A written response plan that follows the Authority’s timing rules |
| Impact assessment | 24 | A living document, started in Sprint 0 and finished in Sprint 7 |
| Data stored abroad | 26 | Choose the hosting country early; confirm which transfer conditions apply |

**Open question for the lawyer:** when a caregiver manages an adult’s records, how must that adult’s own consent be recorded? Until that is answered, ask the patient to confirm on the caregiver’s phone.

### Security controls

Test the app against the OWASP MASVS and the API against the OWASP API Security Top 10.

| Area | Control |
| --- | --- |
| Passwords | Argon2id, at least 12 characters, known leaked passwords rejected |
| Sessions | Tokens expire after 30 days and can be cancelled per device |
| App lock | Fingerprint, face or device PIN after 2 minutes in the background |
| Permissions | A policy on every endpoint, denied by default |
| Data on the phone | Encrypted database and documents; keys in secure storage; excluded from cloud backup |
| Data on the server | Encrypted disks, backups and sensitive fields |
| Data in transit | HTTPS only, with HSTS |
| Uploads | JPEG, PNG or PDF only, 10 MB limit, file content checked, malware scan |
| Doctor’s QR link | 256-bit random token, stored as a hash, valid 15 minutes, can be cancelled |
| Abuse | Rate limits on sign-in, password reset, invitations and share links |
| Notifications | No medicine name on the lock screen by default |
| Logs | No health data, tokens or passwords; record access goes to the audit log |
| Secrets | Never in Git; secret scanning in CI |

### If a breach happens

1. Contain it: cancel tokens, rotate keys and block the route.
2. Record what happened, when, and whose data was affected.
3. Notify the Data Protection Authority, and affected users where the rules require it.
4. Fix the cause and write a short review within a week.

## UI and UX

Design for the oldest user first: if a 70-year-old can mark a dose as taken without help, everyone else can too.

**Navigation.** Four tabs: Today, Medicines, Records and Family. The profile being viewed is always named at the top, so nobody edits the wrong person.

**Core screens**

1. Language choice, sign up and consent
2. Today: due medicines and the next clinic date
3. Add a medicine, one question per screen
4. Records list, scanner and document viewer
5. Clinic visit: what to bring and “Show to doctor”
6. Family: profiles, invitations and roles
7. Settings: language, text size, app lock, privacy

**Design rules**

- Body text is 18 px or larger, and layouts still work at 200% text size.
- Touch targets are at least 48 × 48 dp.
- Colour never carries meaning alone; pair it with an icon and a word.
- Every icon button has a label for TalkBack and VoiceOver.
- Use Noto Sans, Noto Sans Sinhala and Noto Sans Tamil, and leave about 40% extra room for longer translations.
- Every screen has loading, empty, offline and error states.
- Error messages say what to do next, without technical words.
- Ask for camera or notification access only when the feature needs it.

**Testing with people.** Test the clickable prototype in Sprint 0, reminders in Sprint 3 and the full app in Sprint 8. Five people per round is enough. The target: four of five add a medicine without help in under two minutes.

## Coding standards

Tools enforce the standards, so code review can focus on design and correctness.

### Laravel

- Follow PSR-12 through Laravel Pint, and run Larastan at level 8.
- Add `declare(strict_types=1);` and full types to every file.
- Keep controllers to one action call. Put business rules in Actions.
- Validate only in Form Requests, and authorise only through Policies.
- Never return a model directly; always use an API Resource.
- Use enums for statuses, never loose strings.
- Prevent lazy loading outside production, to catch slow repeated queries.

```php
final class StoreMedicineController
{
    public function __invoke(
        StoreMedicineRequest $request, // validates and authorises
        CareProfile $profile,
        CreateMedicine $createMedicine,
    ): JsonResponse {
        $medicine = $createMedicine->handle($profile, $request->toData());

        return MedicineResource::make($medicine)
            ->response()
            ->setStatusCode(201);
    }
}
```

### React Native

- Use TypeScript strict mode, ESLint and Prettier. Do not use `any`.
- Write function components only, and keep each file under about 200 lines.
- Put data and logic in hooks; components only display.
- Generate API types from OpenAPI, and check untrusted input with Zod.
- Take colours, spacing and text from design tokens, and all words from translation files.

```tsx
export function MedicineListScreen({ profileId }: Props) {
  const { t } = useTranslation('medicines');
  const { medicines, status, retry } = useMedicines(profileId);

  if (status === 'loading') return <LoadingState />;
  if (status === 'error') return <ErrorState onRetry={retry} />;
  if (medicines.length === 0) return <EmptyState title={t('empty')} />;

  return <MedicineList items={medicines} />;
}
```

### Naming

| Item | Style | Example |
| --- | --- | --- |
| PHP class | PascalCase | `CreateMedicine` |
| Database table | plural snake\_case | `dose_logs` |
| Component file | PascalCase | `MedicineCard.tsx` |
| Hook | camelCase with `use` | `useMedicines.ts` |
| Branch | type/ticket-summary | `feat/SP-42-add-medicine` |
| Commit | Conventional Commits | `feat(medicines): add schedule form` |

### Git workflow

1. Keep `api/`, `mobile/` and `docs/` in one repository.
2. Branch from `main`, and merge within two days.
3. Keep pull requests under about 400 changed lines, with screenshots for interface changes.
4. Merge only when CI passes and the other developer approves. Working alone, review your own changes the next day.
5. Record big decisions as one-page notes in `docs/adr/`.

### Definition of done

- [ ] Acceptance criteria met, on Android and iOS
- [ ] Tests written, including one for a user who must not have access
- [ ] Works offline, or explains why it cannot
- [ ] Text in all three languages, and labels for screen readers
- [ ] No health data in logs or crash reports
- [ ] API documents updated and CI passing

## Sprint plan

Each sprint ends with a working build on a real phone. The plan holds 424 hours of work inside 540 hours of capacity.

*Chart: Nine two-week sprints lead to a public beta (Sprint timeline · 4 January to 7 May 2027)*

+ 2027\. Bars are sprints, diamonds are gates.
+ 1 Feb · 1 Mar · 1 Apr · 1 May
+ 0 Foundation · 4 Jan to 15 Jan
+ 1 Accounts and app shell · 18 Jan to 29 Jan
+ 2 Family profiles · 1 Feb to 12 Feb
+ 3 Medicines, reminders · 15 Feb to 26 Feb
+ 4 Offline sync · 1 Mar to 12 Mar
+ 5 Documents, clinics · 15 Mar to 26 Mar
+ 6 Doctor summary, alerts · 29 Mar to 9 Apr
+ 7 Security and privacy · 12 Apr to 23 Apr
+ Gate: real data allowed · 23 Apr
+ 8 Beta release · 26 Apr to 7 May
+ Public beta · 7 May

Hours are first estimates for both developers together. After Sprint 2, compare them with the real hours and adjust the rest of the plan.

### Sprint 0: Foundation (4 to 15 January)

**Goal:** the problem is confirmed, and an empty app and API deploy automatically.

- [ ] Interview five caregivers and two health workers (8 h)
- [ ] Write user stories and start the impact assessment (6 h)
- [ ] Design the core flows in Figma and test the prototype (10 h)
- [ ] Set up the repository, linting and static analysis (8 h)
- [ ] Build the CI pipelines (8 h)
- [ ] Set up Docker and a staging server (8 h)

**Done when:** a merge to `main` updates staging, and the app opens on a phone.

### Sprint 1: Accounts and app shell (18 to 29 January)

**Goal:** a person can join safely in their own language.

- [ ] Build design tokens and base components (10 h)
- [ ] Add navigation and three languages (8 h)
- [ ] Build the API for sign up, email check, sign in, sign out and password reset (12 h)
- [ ] Build the sign-in screens and secure token storage (8 h)
- [ ] Add the app lock (4 h)
- [ ] Build the consent screens and records (6 h)

**Done when:** a new user signs up in Sinhala, gives consent, and unlocks the app with a fingerprint.

### Sprint 2: Family profiles (1 to 12 February)

**Goal:** a caregiver manages a parent’s profile, and nobody else can see it.

- [ ] Build the profile and membership tables and API (10 h)
- [ ] Add owner, editor and viewer rules, with access tests (10 h)
- [ ] Set up the encrypted local database (10 h)
- [ ] Build the profile screens (8 h)
- [ ] Add invitations (6 h)
- [ ] Add the audit log (4 h)

**Done when:** automated tests prove an outsider gets `404` on every profile route.

### Sprint 3: Medicines and reminders (15 to 26 February)

**Goal:** the phone reminds the patient, even offline.

- [ ] Build the medicines and schedules API (10 h)
- [ ] Build the medicine screens (10 h)
- [ ] Build the reminder scheduler that refills itself (14 h)
- [ ] Add Taken, Skip and Snooze, with the dose log (8 h)
- [ ] Test on four phone models and with five older users (6 h)

**Done when:** reminders arrive on time for three days in airplane mode, including after a restart.

### Sprint 4: Offline sync (1 to 12 March)

**Goal:** two family members see the same data without losing changes.

- [ ] Build the outbox and safe repeated sending (14 h)
- [ ] Build the change feed, including deletions (12 h)
- [ ] Handle edit conflicts (8 h)
- [ ] Show sync status in the app (4 h)
- [ ] Test lost connections, duplicates and two devices (10 h)

**Done when:** 50 offline changes from two phones sync with no loss and no duplicates.

### Sprint 5: Documents and clinics (15 to 26 March)

**Goal:** the paper clinic book has a safe digital copy.

- [ ] Build scanning, cropping and compression (10 h)
- [ ] Build private upload with file checks and malware scan (14 h)
- [ ] Build the document list, viewer and labels, with encrypted offline copies (8 h)
- [ ] Add appointments and their reminders (10 h)
- [ ] Add the “what to bring” list (6 h)

**Done when:** a scanned page opens offline, and its file link stops working after 5 minutes.

### Sprint 6: Doctor summary and alerts (29 March to 9 April)

**Goal:** a doctor understands the patient’s situation in under a minute.

- [ ] Build the one-page summary (10 h)
- [ ] Build expiring links and QR codes (12 h)
- [ ] Build the doctor’s web page (8 h)
- [ ] Send missed-dose alerts to caregivers (10 h)
- [ ] Add link cancelling and access history (8 h)

**Done when:** a cancelled or expired link shows nothing, and the family can see when a link was opened.

### Sprint 7: Security and privacy (12 to 23 April)

**Goal:** the app is safe enough for real health data. This sprint holds 40 hours because of the Sinhala and Tamil New Year.

- [ ] Start the closed test on day one, with at least 12 testers and made-up data (4 h)
- [ ] Build data export and account deletion (10 h)
- [ ] Check against OWASP MASVS and fix the findings (10 h)
- [ ] Rehearse a backup restore and a breach (4 h)
- [ ] Fix accessibility and translation problems (6 h)
- [ ] Finish the impact assessment (6 h)

**Gate:** no open high-risk findings, a successful restore, and a finished impact assessment. If any fails, stay with made-up data.

### Sprint 8: Beta release (26 April to 7 May)

**Goal:** families can install the app.

- [ ] Apply for Google Play production access on day one
- [ ] Fix problems found in the closed test (16 h)
- [ ] Improve speed on a low-cost phone (6 h)
- [ ] Prepare the store page, privacy policy and health data forms (8 h)
- [ ] Set up production, monitoring and alerts (8 h)
- [ ] Test the full app with five older users (6 h)
- [ ] Release and finish the handover notes (4 h)

**Done when:** the beta is live, alerts reach the team, and every quality target has been measured.

### Weekly rhythm

| When | What | Time |
| --- | --- | --- |
| First Monday | Plan the sprint | 1 hour |
| Every working day | Short written update | 5 minutes |
| Middle Friday | Refine the next sprint’s stories | 30 minutes |
| Last Friday | Demo on a real phone, then review what to improve | 1 hour |

## Testing and release

Test access rules and sync hardest, because mistakes there expose or lose health data.

| Level | Tool | What it covers | Runs |
| --- | --- | --- | --- |
| Unit | Pest, Jest | Actions, schedule maths, sync rules | Every pull request |
| API | Pest | Every endpoint: allowed, denied, invalid | Every pull request |
| Screen | React Native Testing Library | States, forms, labels | Every pull request |
| Full flow | Maestro | Sign up, add medicine, share summary | Nightly |
| Security | Composer and pnpm audit, secret scan, OWASP ZAP | Known weaknesses | Weekly and before release |
| Device | By hand | Reminders, camera, offline | End of each sprint |

Aim for 80% coverage in the backend domain modules and mobile sync code, and 100% of endpoints with a denied-access test.

### Pipeline

1. A pull request runs formatting, static analysis, tests and security checks.
2. A merge to `main` deploys the API to staging and creates an internal app build.
3. A version tag deploys to production after manual approval, with a database backup first.
4. If errors rise after a release, return to the previous version. Keep database changes compatible with it.

Use three separate environments: local, staging and production. Never copy production data into the other two.

### Google Play rule

A new personal developer account needs a [closed test with at least 12 testers for 14 days in a row](https://support.google.com/googleplay/android-developer/answer/14151465?hl=en). Only then can you apply for production access, which also unlocks open testing. Google’s review usually takes up to seven days. Starting on 12 April makes 7 May possible, with only a few days to spare.

## Risks

Offline sync and phone battery settings are the two risks most likely to delay the project.

| Risk | Likelihood | Effect | Response |
| --- | --- | --- | --- |
| Android battery saving blocks reminders | High | High | Test on real Samsung, Xiaomi and similar phones in Sprint 3; guide users through settings |
| Sync takes longer than planned | Medium | High | Drop appointments and missed-dose alerts first; both are “Should” features |
| One user sees another’s records | Low | Very high | Policies on every route, denied-access tests, audit log |
| Users treat the app as medical advice | Medium | High | Record only what the doctor wrote; say so clearly in the app |
| PDPA rules change | Medium | Medium | Check the Authority’s website each month |
| Fewer than 12 testers | Medium | Medium | Recruit 20 people by the end of March |

## Budget

Expect small running costs until the app has many users. These are approximate figures from general knowledge, so check current prices before you commit.

| Item | Approximate cost |
| --- | --- |
| Google Play account | USD 25, once |
| Apple Developer account | USD 99 a year |
| Server, database, storage and backups | USD 30 to 60 a month |
| Domain name | USD 10 to 20 a year |
| Legal review of consent and privacy policy | Ask for a quote |

To spend less, release on Android first and add iOS after the beta.

## First week

1. Confirm the team, the weekly hours and the app name.
2. Book the seven interviews.
3. Create the GitHub repository and the sprint board, and copy in the Sprint 0 tasks.
4. Run a new Laravel 13 project and an Expo SDK 58 development build side by side.
5. Write the first two decision notes: “modular monolith” and “offline-first with an outbox”.
