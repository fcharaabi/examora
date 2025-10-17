# examOra

examOra is a multi-exam learning platform built with Next.js 14 (App Router) and TypeScript. It delivers configuration-driven exam subsites, authentic simulations, rubric-aligned AI feedback, and adaptive study plans across language, business, and IT certifications.

## Getting started

1. **Install dependencies**
   ```bash
   pnpm install
   ```
2. **Set environment variables**
   - Copy `.env.example` to `.env.local` and edit values as needed (Postgres connection, NextAuth secret, public app URL).
3. **Run database migrations and seed demo data**
   ```bash
   pnpm prisma:migrate
   pnpm prisma:seed
   ```
4. **Start the dev server**
   ```bash
   pnpm dev
   ```
   The app will be available at `http://localhost:3000`.

### Useful scripts

- `pnpm lint` – Next.js ESLint checks
- `pnpm demo` – Run the app with an in-memory demo database
- `pnpm typecheck` – TypeScript project check
- `pnpm test` – Jest unit tests (SRS + scoring)
- `pnpm test:e2e` – Playwright smoke tests
- `pnpm prisma:generate` – Generate Prisma Client

## Architecture overview

- **App Router** pages for marketing (`/(marketing)`), onboarding, diagnostic, dashboard, training, simulation, results, and AI voice partner.
- **Exam Registry** (`lib/exam-registry`) drives exam themes, landing pages, skill schema, and simulation structure.
- **AI mocks** (`lib/ai`) provide deterministic plan generation and rubric-aligned feedback that can be replaced with real models later.
- **State management** via Zustand stores for preferences, exam selection, training flow, and SRS queue.
- **Design system** built with Tailwind CSS, shadcn/ui, and lucide icons.
- **Accessibility & compliance**: dyslexia font toggle, high-contrast mode, GDPR consent controls, privacy/terms placeholders.
- **Auth & data**: NextAuth (credentials placeholder) with Prisma/Postgres backend, extensive schema covering attempts, sessions, SRS cards, feedback, and landing pages. `scripts/seed.ts` populates demo data from the registry.

## Adding a new exam

1. **Create the exam definition**
   - Add the exam to `lib/exam-registry/data.ts` following the existing structure (skills, sections, rubric, theme, landing pages).
   - Include hero/section assets under `public/themes` or adjust the landing page factory to use remote assets.
2. **Seed data**
   - Update the seed script (`scripts/seed.ts`) if you want the new exam to appear in demo content.
   - Run `pnpm prisma:seed` after migrating.
3. **Landing pages & routes**
   - Ensure each landing page has a unique slug (e.g., `/english/toefl`, `/english/toefl/practice`). The marketing catch-all route will statically generate pages automatically.
4. **Tailor flows if needed**
   - Add exam-specific prompts or micro-skill drills under training or simulation components if the structure differs significantly.

## Testing notes

- Unit tests cover the spaced repetition scheduler and score mapping logic.
- Playwright smoke tests ensure marketing and onboarding flows render.
- Additional e2e tests can be added under `tests/e2e` as the product evolves.

## Security & compliance

- Scores and analytics are explicitly labeled as non-official and rubric-aligned estimates.
- Consent toggles control analytics and AI model training usage.
- Privacy and Terms pages act as placeholders until final legal copy is ready.

## Credentials

- Demo user: `demo@examora.com`
- Password: `examora-demo`

> **Reminder:** Replace the seeded credentials, NextAuth secret, and database URL before production deployment.
