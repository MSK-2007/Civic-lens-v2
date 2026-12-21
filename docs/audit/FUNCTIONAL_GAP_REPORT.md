# CivicLens â€” Functional Gap Report & Complaint Lifecycle Verification

**Branch:** `ui-redesign`
**Audit Date:** 2026-12-21

---

## 1. End-to-End Complaint Lifecycle Verification

| Step | Status | Evidence & Implementation Details | Gaps / Observations |
| :--- | :--- | :--- | :--- |
| **1. Civilian registration / login** | **Implemented** | `apps/web/src/components/AuthForms.tsx`, `apps/web/src/app/auth/callback/route.ts`, `supabase/migrations/20261208000100_init_foundation.sql` (`handle_new_user` trigger forces `role = 'citizen'`), `apps/android/app/(auth)/*`. | None functionally; portal auth pages still use legacy visual tokens rather than landing page tokens. |
| **2. Complaint submission** | **Implemented** | Web: `/citizen/complaints/new` (`ComplaintWorkflowViews.tsx`); Android: `/(tabs)/submit` (`apps/android/app/(tabs)/submit.tsx`); API: `POST /api/v1/complaints` (`apps/web/src/app/api/v1/complaints/route.ts`) + private attachment upload flow (`/attachments/upload-url` â†’ Supabase Storage â†’ `/attachments`). | Background AI enrichment via `after()` is non-blocking; if `GEMINI_API_KEY` is unset, returns `aiEmbeddingStatus: 'unconfigured'`. |
| **3. Supabase persistence** | **Implemented** | `create_complaint_with_history` RPC (`20261208000300_phase03_core_complaints.sql`) atomically inserts into `complaints`, `complaint_status_history`, and `notifications` (notifying reporter, department officers, or active administrators if department is unstaffed). | `complaints` direct `INSERT` RLS policy is intentionally omitted so all inserts go through the atomic RPC. |
| **4. Admin complaint queue** | **Implemented** | UI: `/admin/complaints` (`apps/web/src/app/admin/complaints/page.tsx`) and `/dashboard` (`apps/web/src/app/dashboard/page.tsx`) render `ComplaintDirectoryView` with `mode="admin"` (`scope: 'all'`). Backend: `listComplaintsScoped` (`complaints-server.ts`) and `list_complaints_with_sla_filter` RPC (`20261209000400_phase04_operational_queues_sla.sql`). RLS: `complaints_select_authorized` allows `public.is_administrator()`. | **Verified:** Civilian-created complaints are immediately visible to active administrators under existing RLS and API queries. |
| **5. Admin assignment** | **Implemented** | Single assignment: `POST /api/v1/complaints/[id]/assign` â†’ `assign_complaint_to_officer` RPC. Batch assignment (up to 20): `POST /api/v1/complaints/batch-assign` â†’ `batch_assign_complaints` RPC. Escalation: `POST /api/v1/complaints/[id]/escalate` â†’ `escalate_complaint` RPC. | All mutations are serialized with `FOR UPDATE` row locks and logged to `admin_audit_logs` when actor is an administrator. |
| **6. Status update** | **Implemented** | `PATCH /api/v1/complaints/[id]/status` â†’ `transition_complaint_status` RPC enforces `is_valid_complaint_status_transition` and role rules, appends `complaint_status_history`, updates `resolved_at`, and creates notifications. | Direct PostgREST updates to `status`, `current_assignee_id`, `resolved_at`, `priority`, and escalation fields are blocked by `protect_complaint_fields_on_update` trigger. |
| **7. Civilian dashboard update** | **Partially Implemented** | `ComplaintDirectoryView` (`/citizen/complaints`) and `ComplaintDetailWorkbench` (`/citizen/complaints/[id]`) + `NotificationsBellButton` (`NotificationsCenter.tsx`) subscribe to Supabase Realtime (`postgres_changes` on `complaints`, `complaint_status_history`, `notifications`). | **Gap:** `/citizen` (`apps/web/src/app/citizen/page.tsx`) is a Server Component that fetches summary counts (`totalCount`, `openCount`, `resolvedCount`) only on page load/refreshâ€”it does not auto-refresh via Realtime. Android complaint screens (`apps/android/app/(tabs)/complaints.tsx`) also load on mount/filter change without Realtime subscriptions. |
| **8. Resolution (& Reopen)** | **Implemented** | Officers/Admins transition complaints to `Resolved` (setting `resolved_at = now()`). Citizens can transition their own `Resolved` complaints to `Reopened` with a reason (`>= 5` chars) via `transition_complaint_status`. | Complete. |

---

## 2. Identified Functional, Security & Quality Gaps

### 2.1 High / Medium Priority Gaps
1. **Stale Playwright E2E Suite (`apps/web/e2e/foundation.spec.ts`):**
   - Expects `getByRole('heading', { name: 'CivicLens' })` on `/`, which no longer matches the redesigned `LandingHero.tsx`.
   - Navigates directly to `/citizen`, `/dashboard`, and `/admin` without authentication, which now redirect to `/login?redirectTo=...` via `middleware.ts`.
   - Missing end-to-end Playwright tests for the full authenticated complaint lifecycle (citizen submit â†’ admin queue â†’ assign â†’ status update â†’ resolved â†’ citizen view).
2. **Design System Token Divergence (`ui-redesign` vs Portal Pages & Android):**
   - `/` and `/about` use `#F8F9FC`, `#14172B`, `#5B6178`, `#5B45F5`, `#12B886`.
   - `packages/design-system/src/tokens.css`, `tokens.ts`, `PortalShells.tsx`, `AuthForms.tsx`, and `apps/android/src/theme/swiss.ts` still use `#F7F8FC`, `#20243A`, `#73788C`, `#6C4CF1`, `#20B486`.
3. **Citizen Home & Android Realtime Updates:**
   - `/citizen` summary counts and Android `/(tabs)/complaints` do not subscribe to `postgres_changes` (only `/citizen/complaints`, `/citizen/complaints/[id]`, and `NotificationsCenter.tsx` do).
4. **In-Memory AI Rate Limiter (`apps/web/src/lib/ai-server.ts`):**
   - `enforceAiActorRateLimit` uses an in-memory store (`@civiclens/shared/ai`), which resets on serverless cold starts and is not shared across multiple instances.
5. **Scheduled SLA Escalation / Abandoned Upload Cleanup:**
   - `cleanup_abandoned_complaint_uploads` exists in SQL (`20261208000300_phase03_core_complaints.sql`), and `supabase/functions/README.md` notes future scheduled SLA escalation jobs, but no cron/Edge Function is currently deployed to run these automatically.

### 2.2 Test & Verification Gaps
- **Missing Live Integration / E2E Coverage:**
  - No automated Playwright E2E test exercises an authenticated multi-role complaint lifecycle against a live or local Supabase instance.
  - `node_modules` is not installed in this checkout, so `vitest`, `tsc`, `eslint`, and `next build` could not be executed during this read-only audit.
