pnpm lint# CivicLens â€” Complete Repository Audit (`ui-redesign` Branch)

**Audit Date:** 2026-12-21
**Repository:** `C:\Manish\New civic lens\CivicLens`
**Branch:** `ui-redesign` (clean working tree, up to date with `origin/ui-redesign`)
**Scope:** Read-only structural, database, security, API, UI, AI, test, and build audit prior to any implementation changes.

---

## 1. Monorepo Architecture & Package Inventory

CivicLens is a `pnpm` (`pnpm@10.34.9`, Node `>=22.0.0`) + Turborepo (`turbo.json`) monorepo organized into `apps/*`, `packages/*`, `supabase/*`, `tests/*`, `tooling/*`, and `docs/*`.

### 1.1 Applications (`apps/`)
| App | Package Name | Framework | Purpose | Key Files |
| :--- | :--- | :--- | :--- | :--- |
| Web & API | `@civiclens/web` | Next.js `^16.5.1`, React `^19.3.1`, Tailwind CSS `^4.3.5`, GSAP `^3.15.1` | Public site, Citizen/Officer/Admin portals, REST API `/api/v1/*` | `apps/web/package.json`, `apps/web/next.config.mjs`, `apps/web/src/middleware.ts` |
| Android | `@civiclens/android` | Expo `^58.1.1`, Expo Router `^58.0.34`, React Native `0.88.2` | Native Android citizen & officer/admin complaint client | `apps/android/package.json`, `apps/android/app.config.ts`, `apps/android/app.json`, `apps/android/eas.json` |

### 1.2 Shared Workspace Packages (`packages/`)
| Package | Purpose | Key Exports / Files |
| :--- | :--- | :--- |
| `@civiclens/types` | Domain TypeScript interfaces and enums (`UserRole`, `ComplaintStatus`, `ComplaintPriority`, `SlaState`, `DepartmentCategory`, `ApiEnvelope`) | `packages/types/src/{api,complaint,department,user,index}.ts` |
| `@civiclens/validation` | Zod schemas for env (`validatePublicWebEnv`, `validateServerEnv`, `validateExpoEnv`), auth, complaints, attachments, AI inputs | `packages/validation/src/{domain,env,index}.ts` |
| `@civiclens/business-logic` | RBAC permissions (`ROLE_PERMISSIONS`), route guards (`resolveAuthorizedRedirectPath`, `getDefaultHomeRouteForRole`), SLA calculation (`computeSlaState`), workflow state machine, 6 department seed definitions (`DEPARTMENT_SEED_DATA`) | `packages/business-logic/src/{authorization,bootstrap,departments,sla,workflow,index}.ts` |
| `@civiclens/design-system` | Shared React web UI primitives (`Button`, `Card`, `Badge`, `Dialog`, `Input`, `Select`, `Table`, `Tabs`, `Sidebar`, `Header`, etc.) + CSS tokens | `packages/design-system/src/{tokens.css,tokens.ts,index.ts}`, `packages/design-system/src/components/*` |
| `@civiclens/api-client` | Typed HTTP client (`createApiClient`) consuming `/api/v1/*` endpoints for both Web and Android | `packages/api-client/src/index.ts` |
| `@civiclens/shared` | API response envelopes (`createSuccessEnvelope`, `createErrorEnvelope`), Supabase clients (`browser.ts`, `server.ts`, `native.ts`, `database.types.ts`), Gemini AI adapter, prompts, rate limiter, and resilience utilities | `packages/shared/src/{api,supabase,ai,index.ts}` |

### 1.3 Tooling & Scripts (`tooling/`)
- `tooling/scripts/load-root-env.cjs`: Loads root `.env` synchronously without overriding existing OS/CI/Vercel/EAS variables.
- `tooling/scripts/bootstrap-admin.mjs`: One-time CLI (`pnpm bootstrap:admin -- --email <email>`) using `SUPABASE_SERVICE_ROLE_KEY` to invoke `public.bootstrap_first_administrator`.
- `tooling/eslint/base.mjs` and `tooling/typescript/{base,library,nextjs,react-native}.json`: Shared lint and TypeScript configs.

---

## 2. Database, Migrations & RLS Audit (`supabase/`)

### 2.1 Configuration & Seed Data
- `supabase/config.toml`: Local Supabase config (`project_id = "civiclens"`, PG 15, API port `54321`, DB port `54322`, Studio `54323`, `site_url = "http://localhost:3000"`, `additional_redirect_urls = ["http://localhost:3000/**", "civiclens://**"]`, storage `file_size_limit = "25MiB"`).
- `supabase/seed/0001_departments.sql`: Idempotently seeds 6 departments (`ROADS`, `WASTE`, `WATER`, `ELEC`, `ENV`, `TRAF`) with deterministic UUIDs matching `DEPARTMENT_SEED_DATA` in `packages/business-logic/src/departments.ts`.
- `supabase/functions/README.md`: Placeholder only; no Supabase Edge Functions are deployed.

### 2.2 Migrations Inventory
1. `20261208000100_init_foundation.sql`:
   - Tables: `profiles`, `departments`, `user_departments`.
   - Security helpers: `is_administrator()`, `prevent_self_role_escalation()` trigger, `handle_new_user()` trigger (forces `role = 'citizen'`).
   - RLS enabled on all 3 tables.
2. `20261208000200_phase02_auth_rbac_audit.sql`:
   - Adds `user_departments.is_active`, `admin_audit_logs`, `user_security_events`.
   - Adds `is_active_department_officer(dept_id)` and `bootstrap_first_administrator(target_user_id, bootstrap_note)` (revoked from `PUBLIC`/`anon`/`authenticated`).
   - Tightens `profiles_update_own_or_admin` to require `is_active = true` for self-updates.
3. `20261208000300_phase03_core_complaints.sql`:
   - Enums: `complaint_status`, `complaint_priority`, `notification_type`; sequence `complaint_ref_seq` (`CL-YYYY-000001`).
   - Tables: `complaints`, `complaint_assignments`, `complaint_attachments`, `complaint_status_history`, `notifications`.
   - Transactional `SECURITY DEFINER` RPCs: `create_complaint_with_history`, `assign_complaint_to_officer`, `transition_complaint_status`, `finalize_complaint_attachment`, `cleanup_abandoned_complaint_uploads`.
   - Private storage bucket `complaint-attachments` (25 MiB limit, `image/jpeg`, `image/png`, `image/webp`, `application/pdf`) with `can_access_complaint_storage_object` and `can_delete_complaint_storage_object`.
   - Registers `notifications`, `complaints`, and `complaint_status_history` in `supabase_realtime` publication.
4. `20261209000400_phase04_operational_queues_sla.sql`:
   - Extends `notification_type` with `'complaint_escalated'`.
   - Adds `escalated_at`, `escalation_level`, `escalation_reason` to `complaints`.
   - Adds `compute_complaint_sla_state`, hardened `protect_complaint_fields_on_update` trigger (blocks direct PostgREST mutations to `status`, `current_assignee_id`, `resolved_at`, `priority`, and escalation columns even for administrators), `batch_assign_complaints`, `escalate_complaint`, `get_command_operational_metrics`, `get_department_officer_workloads`, `list_complaints_with_sla_filter`.
5. `20261209000500_phase05_ai_pgvector.sql`:
   - Enables `vector` extension (`pgvector`).
   - Tables: `complaint_embeddings` (`vector(768)` with HNSW cosine index), `ai_recommendations`, `complaint_relationships`.
   - RPCs: `upsert_complaint_embedding`, `search_similar_complaints`, `record_ai_recommendation`, `review_ai_recommendation`, `upsert_complaint_relationship`, `get_ai_governance_overview`.

### 2.3 Critical Verification: Admin Visibility of Civilian Complaints
- **Result: VERIFIED / WORKING BY DESIGN.**
- `complaints_select_authorized` (`20261208000300_phase03_core_complaints.sql`) grants `SELECT` to `authenticated` users when `p.is_active = true` and `(reporter_id = auth.uid() OR public.is_administrator() OR public.is_active_department_officer(department_id))`.
- `listComplaintsScoped` (`apps/web/src/lib/complaints-server.ts`) and `list_complaints_with_sla_filter` (`20261209000400_phase04_operational_queues_sla.sql`) both allow `administrator` (`scope = 'all'`) to query all complaints across all departments without reporter/department restriction.
- `create_complaint_with_history` also notifies active administrators directly when a target department has 0 active assigned officers (`v_officer_count = 0`).

---

## 3. Authentication, Authorization & API Security Audit

- **Middleware (`apps/web/src/middleware.ts`):** Protects `/citizen/*`, `/dashboard/*`, `/admin/*`, `/profile`, `/settings`. Verifies `supabase.auth.getUser()`, checks `profiles.is_active`, enforces `role === 'administrator'` for `/admin/*`, blocks `citizen` from `/dashboard/*`, and checks `user_departments` membership for `department_officer` on `/dashboard/<slug>`.
- **Server Auth (`apps/web/src/lib/server-auth.ts`):** `requireServerPageAccess` re-validates session, active status, role, and department membership on Server Components.
- **API Handler (`apps/web/src/lib/api-handler.ts`):** `withApiHandler` / `withRouteApiHandler` wraps every `/api/v1/*` route with structured error envelopes, Zod validation, `EnvValidationError` handling, and request IDs (`X-Request-Id`). Supports both cookie-based SSR sessions (Web) and `Authorization: Bearer <token>` (Android).
- **OAuth & Recovery (`apps/web/src/app/auth/callback/route.ts`):** Handles PKCE `code` exchange, `token_hash` OTP verification, suspended user sign-out, security event logging, and `resolveAuthorizedRedirectPath` to prevent open redirects.

---

## 4. Phase 05 Gemini AI & pgvector Audit

- **Adapter (`packages/shared/src/ai/gemini-adapter.ts`):** Uses `@google/genai` server-side only. Defaults to `gemini-2.5-flash` and `gemini-embedding-001` (`768`-dim MRL + L2 normalization; explicitly rejects retired `text-embedding-004`).
- **Non-blocking Enrichment (`apps/web/src/app/api/v1/complaints/route.ts`):** `POST /api/v1/complaints` schedules embedding generation and classification via Next.js `after()` with `BACKGROUND_AI_RETRY_POLICY` so complaint submission returns HTTP 201 immediately.
- **Human-in-the-loop:** `ai_recommendations` and `complaint_relationships` require human review (`review_status = 'pending'`); AI never auto-merges or auto-closes complaints.
- **Rate Limiting (`apps/web/src/lib/ai-server.ts`):** `enforceAiActorRateLimit` applies per-user in-memory rate limits (`20/min` infer, `30/min` search, `40/min` review). *Note:* In-memory rate limiting is per-instance in serverless deployments.

---

## 5. Design System & Visual Alignment Audit

- **Landing & About Redesign (`apps/web/src/app/page.tsx`, `apps/web/src/app/about/page.tsx`, `apps/web/src/components/landing/*`, `apps/web/src/components/about/*`):** Uses a refined palette (`#F8F9FC` background, `#14172B` primary ink, `#5B6178` secondary ink, `#5B45F5` primary violet, `#12B886` emerald, `#EEEBFF` / `#F2EFFD` lavender surfaces) and `Inter` font.
- **Legacy Portal & Design System Tokens (`packages/design-system/src/tokens.css`, `tokens.ts`, `PortalShells.tsx`, `apps/android/src/theme/swiss.ts`):** Still use older token values (`#F7F8FC` background, `#20243A` text, `#73788C` muted, `#6C4CF1` primary, `#20B486` success, `#E8EAF2` border). These should be aligned to the redesigned landing page visual reference in a future UI unification phase without altering the landing/about pages.

---

## 6. Automated Tests, Build & Deployment Configuration

- **Unit/Integration Tests (`tests/*.test.{ts,tsx}`, `vitest.config.ts`):** 16 test files covering authorization, validation, env, landing page, SEO, design system, Phase 02â€“05 API security, SLA/operations, AI/pgvector, and Android/workspace config.
- **Playwright E2E (`apps/web/playwright.config.ts`, `apps/web/e2e/foundation.spec.ts`):** Outdated relative to the `ui-redesign` landing page and Phase 02 auth middleware (expects `heading` `"CivicLens"` on `/` and unauthenticated `200` on `/citizen`, `/dashboard`, `/admin`).
- **Execution Status in Current Checkout:** `node_modules` is not installed in the current workspace, so `pnpm test` failed immediately (`'vitest' is not recognized`). Per audit restrictions, dependencies were not installed.
- **Deployment:** No `vercel.json` or `Dockerfile` exists in the repo; web deployment relies on standard Next.js build (`next build`) and root `.env` / platform env vars, while Android uses `apps/android/eas.json` (`development`, `preview`, `production` profiles).
