# CivicLens â€” Environment Requirements

**Branch:** `ui-redesign`
**Source of Truth:** `.env.example`, `packages/validation/src/env.ts`, `turbo.json`, `apps/web/next.config.mjs`, `apps/android/app.config.ts`

> **Security Note:** No secret values are included in this document. All secrets must live only in the root `.env` (gitignored) or deployment platform secret stores.

---

## 1. Environment Variables Inventory

| Variable | Required | Visibility | Default | Consumed By | Validation Rules (`packages/validation/src/env.ts`) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `NEXT_PUBLIC_APP_URL` | Yes | Public (Web) | `http://localhost:3000` | `apps/web`, `playwright.config.ts`, `packages/validation` | Valid URL |
| `EXPO_PUBLIC_API_URL` | Yes | Public (Android) | `http://localhost:3000` | `apps/android`, `packages/api-client`, `packages/validation` | Valid URL |
| `NEXT_PUBLIC_SUPABASE_URL` | Yes | Public (Web) | â€” | `apps/web`, `packages/shared`, `tooling/scripts/bootstrap-admin.mjs` | Non-placeholder URL (`https://` or `http://localhost` / `127.0.0.1`) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Yes | Public (Web) | â€” | `apps/web`, `packages/shared`, `packages/validation` | Non-empty, non-placeholder string |
| `EXPO_PUBLIC_SUPABASE_URL` | Yes (Android) | Public (Android) | â€” | `apps/android`, `packages/shared/supabase-native` | Non-placeholder URL (`https://` or `http://localhost` / `127.0.0.1`) |
| `EXPO_PUBLIC_SUPABASE_ANON_KEY` | Yes (Android) | Public (Android) | â€” | `apps/android`, `packages/shared/supabase-native` | Non-empty, non-placeholder string |
| `SUPABASE_SERVICE_ROLE_KEY` | Yes (Server/CLI) | **SECRET (Server-only)** | â€” | `apps/web` API routes, `packages/shared/supabase-server`, `tooling/scripts/bootstrap-admin.mjs` | Non-placeholder string; must **not** start with `sb_publishable_` |
| `GEMINI_API_KEY` | Optional (Phase 05 AI) | **SECRET (Server-only)** | â€” | `apps/web` AI routes & background enrichment, `packages/shared/ai` | Optional; if absent or placeholder, AI endpoints degrade gracefully (`503 SERVICE_UNAVAILABLE`) |
| `GEMINI_MODEL` | Optional | Server-only | `gemini-2.5-flash` | `packages/shared/ai`, `packages/validation` | Non-empty string |
| `GEMINI_EMBEDDING_MODEL` | Optional | Server-only | `gemini-embedding-001` | `packages/shared/ai`, `packages/validation` | Non-empty string (768-dim MRL; legacy `text-embedding-004` is rejected) |

---

## 2. External Service Configuration (Non-Env)

1. **Google OAuth:** Delegated to Supabase Auth (`signInWithOAuth({ provider: 'google' })`). No Google Client ID/Secret is stored in `.env`. Must be configured in Supabase Dashboard â†’ Authentication â†’ Providers â†’ Google, with redirect URLs:
   - `http://localhost:3000/auth/callback`
   - `https://<production-domain>/auth/callback`
   - `civiclens://auth/callback`
2. **Supabase Storage:** Private bucket `complaint-attachments` (25 MiB limit) is provisioned by migration `20261208000300_phase03_core_complaints.sql`.
3. **Supabase Extensions:** `pgcrypto` (Phase 01) and `vector` / `pgvector` (Phase 05) must be enabled on the target PostgreSQL instance.
