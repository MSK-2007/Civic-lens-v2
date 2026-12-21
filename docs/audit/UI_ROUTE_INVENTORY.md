# CivicLens â€” UI & API Route Inventory

**Branch:** `ui-redesign`
**Audit Date:** 2026-12-21

---

## 1. Web Application Routes (`apps/web/src/app/`)

### 1.1 Public & Marketing Routes
| Route | File | Auth | Visual Style | Notes |
| :--- | :--- | :--- | :--- | :--- |
| `/` | `apps/web/src/app/page.tsx` | Public | **Redesigned (`ui-redesign`)** | Reference visual design (`#F8F9FC`, `#14172B`, `#5B45F5`, `#12B886`) |
| `/about` | `apps/web/src/app/about/page.tsx` | Public | **Redesigned (`ui-redesign`)** | Matches `/` landing visual system |
| `/login` | `apps/web/src/app/login/page.tsx` | Public | Legacy portal tokens | Email/password + Google OAuth (`AuthForms.tsx`) |
| `/register` | `apps/web/src/app/register/page.tsx` | Public | Legacy portal tokens | Citizen registration (`AuthForms.tsx`) |
| `/forgot-password` | `apps/web/src/app/forgot-password/page.tsx` | Public | Legacy portal tokens | Password recovery request |
| `/reset-password` | `apps/web/src/app/reset-password/page.tsx` | Recovery session | Legacy portal tokens | Password reset form |
| `/verify-email` | `apps/web/src/app/verify-email/page.tsx` | Public | Legacy portal tokens | Email verification & resend |
| `/auth/callback` | `apps/web/src/app/auth/callback/route.ts` | Public (PKCE/OTP) | Route Handler | Exchanges code/OTP, logs security event, redirects by role |

### 1.2 Citizen Portal Routes (`/citizen/*`)
Protected by `apps/web/src/middleware.ts` and `requireServerPageAccess` (`apps/web/src/lib/server-auth.ts`).
| Route | File | Purpose |
| :--- | :--- | :--- |
| `/citizen` | `apps/web/src/app/citizen/page.tsx` | Citizen home with live complaint counts (Server Component) and 6 department cards |
| `/citizen/complaints` | `apps/web/src/app/citizen/complaints/page.tsx` | Paginated citizen complaint list (`ComplaintDirectoryView mode="citizen"`) with Realtime subscription |
| `/citizen/complaints/new` | `apps/web/src/app/citizen/complaints/new/page.tsx` | Report submission form with AI pre-check, geolocation, and private attachment upload |
| `/citizen/complaints/[id]` | `apps/web/src/app/citizen/complaints/[id]/page.tsx` | Complaint detail, attachments, chronological timeline, and reopen action (`ComplaintDetailWorkbench`) |

### 1.3 Operations / Department Officer Dashboard (`/dashboard/*`)
Protected by `middleware.ts` (blocks `citizen`; enforces `user_departments` membership for `department_officer` on `/dashboard/<slug>`).
| Route | File | Purpose |
| :--- | :--- | :--- |
| `/dashboard` | `apps/web/src/app/dashboard/page.tsx` | Central Operations & SLA overview, officer workloads, and priority complaint queue |
| `/dashboard/roads` | `apps/web/src/app/dashboard/roads/page.tsx` | Roads & Infrastructure department queue |
| `/dashboard/waste` | `apps/web/src/app/dashboard/waste/page.tsx` | Waste Management department queue |
| `/dashboard/water` | `apps/web/src/app/dashboard/water/page.tsx` | Water & Drainage department queue |
| `/dashboard/electricity` | `apps/web/src/app/dashboard/electricity/page.tsx` | Electricity & Streetlights department queue |
| `/dashboard/environment` | `apps/web/src/app/dashboard/environment/page.tsx` | Public Spaces & Environment department queue |
| `/dashboard/traffic` | `apps/web/src/app/dashboard/traffic/page.tsx` | Traffic & Public Safety department queue |
| `/dashboard/complaints/[id]` | `apps/web/src/app/dashboard/complaints/[id]/page.tsx` | Officer/Admin complaint triage, assignment, status transition, escalation, and AI panel |

### 1.4 Administrator Portal (`/admin/*`)
Protected by `middleware.ts` and `requireServerPageAccess({ allowedRoles: ['administrator'] })`.
| Route | File | Purpose |
| :--- | :--- | :--- |
| `/admin` | `apps/web/src/app/admin/page.tsx` | Platform overview metrics & links to admin modules |
| `/admin/complaints` | `apps/web/src/app/admin/complaints/page.tsx` | Cross-department complaint registry (`ComplaintDirectoryView mode="admin"`) |
| `/admin/complaints/[id]` | `apps/web/src/app/admin/complaints/[id]/page.tsx` | Admin complaint intervention workbench (`ComplaintDetailWorkbench portalMode="admin"`) |
| `/admin/users` | `apps/web/src/app/admin/users/page.tsx` | Paginated user directory |
| `/admin/users/[id]` | `apps/web/src/app/admin/users/[id]/page.tsx` | User role, active/suspended status, and department membership management |
| `/admin/officers` | `apps/web/src/app/admin/officers/page.tsx` | Officer-to-department assignment management |
| `/admin/departments` | `apps/web/src/app/admin/departments/page.tsx` | Six-department SLA and staffing overview |
| `/admin/audit-logs` | `apps/web/src/app/admin/audit-logs/page.tsx` | Append-only `admin_audit_logs` viewer |
| `/admin/ai` | `apps/web/src/app/admin/ai/page.tsx` | AI governance console (embedding coverage, recommendations, duplicate reviews) |

### 1.5 Shared Account Routes
| Route | File | Purpose |
| :--- | :--- | :--- |
| `/profile` | `apps/web/src/app/profile/page.tsx` | User profile editor (`ProfileManager.tsx`) |
| `/settings` | `apps/web/src/app/settings/page.tsx` | Account settings, security events, and session controls |

---

## 2. Web API Routes (`apps/web/src/app/api/v1/`)

All routes use `withApiHandler` / `withRouteApiHandler` (`apps/web/src/lib/api-handler.ts`) and return `{ success, data | error, meta: { requestId, timestamp } }`.

| Category | Method & Path | File |
| :--- | :--- | :--- |
| Health | `GET /api/v1/health` | `apps/web/src/app/api/v1/health/route.ts` |
| Auth & Profile | `GET /api/v1/auth/me` | `apps/web/src/app/api/v1/auth/me/route.ts` |
| Auth & Profile | `POST /api/v1/auth/logout` | `apps/web/src/app/api/v1/auth/logout/route.ts` |
| Auth & Profile | `POST /api/v1/auth/events` | `apps/web/src/app/api/v1/auth/events/route.ts` |
| Auth & Profile | `GET, PATCH /api/v1/profile` | `apps/web/src/app/api/v1/profile/route.ts` |
| Departments | `GET /api/v1/departments` | `apps/web/src/app/api/v1/departments/route.ts` |
| Complaints | `GET, POST /api/v1/complaints` | `apps/web/src/app/api/v1/complaints/route.ts` |
| Complaints | `GET /api/v1/complaints/[id]` | `apps/web/src/app/api/v1/complaints/[id]/route.ts` |
| Complaints | `POST /api/v1/complaints/[id]/assign` | `apps/web/src/app/api/v1/complaints/[id]/assign/route.ts` |
| Complaints | `POST /api/v1/complaints/batch-assign` | `apps/web/src/app/api/v1/complaints/batch-assign/route.ts` |
| Complaints | `PATCH /api/v1/complaints/[id]/status` | `apps/web/src/app/api/v1/complaints/[id]/status/route.ts` |
| Complaints | `POST /api/v1/complaints/[id]/escalate` | `apps/web/src/app/api/v1/complaints/[id]/escalate/route.ts` |
| Attachments | `GET, POST /api/v1/complaints/[id]/attachments` | `apps/web/src/app/api/v1/complaints/[id]/attachments/route.ts` |
| Attachments | `POST /api/v1/complaints/[id]/attachments/upload-url` | `apps/web/src/app/api/v1/complaints/[id]/attachments/upload-url/route.ts` |
| Attachments | `DELETE /api/v1/complaints/[id]/attachments/[attachmentId]` | `apps/web/src/app/api/v1/complaints/[id]/attachments/[attachmentId]/route.ts` |
| Attachments | `POST /api/v1/complaints/[id]/attachments/abandoned` | `apps/web/src/app/api/v1/complaints/[id]/attachments/abandoned/route.ts` |
| Notifications | `GET /api/v1/notifications` | `apps/web/src/app/api/v1/notifications/route.ts` |
| Notifications | `PATCH /api/v1/notifications/[id]/read` | `apps/web/src/app/api/v1/notifications/[id]/read/route.ts` |
| Notifications | `POST /api/v1/notifications/read-all` | `apps/web/src/app/api/v1/notifications/read-all/route.ts` |
| Operations | `GET /api/v1/operations/metrics` | `apps/web/src/app/api/v1/operations/metrics/route.ts` |
| Operations | `GET /api/v1/operations/workloads` | `apps/web/src/app/api/v1/operations/workloads/route.ts` |
| Operations | `GET /api/v1/operations/export` | `apps/web/src/app/api/v1/operations/export/route.ts` |
| Admin | `GET /api/v1/admin/users` | `apps/web/src/app/api/v1/admin/users/route.ts` |
| Admin | `GET /api/v1/admin/users/[id]` | `apps/web/src/app/api/v1/admin/users/[id]/route.ts` |
| Admin | `PATCH /api/v1/admin/users/[id]/role` | `apps/web/src/app/api/v1/admin/users/[id]/role/route.ts` |
| Admin | `PATCH /api/v1/admin/users/[id]/status` | `apps/web/src/app/api/v1/admin/users/[id]/status/route.ts` |
| Admin | `GET /api/v1/admin/departments` | `apps/web/src/app/api/v1/admin/departments/route.ts` |
| Admin | `GET, POST /api/v1/admin/officers/assignments` | `apps/web/src/app/api/v1/admin/officers/assignments/route.ts` |
| Admin | `PATCH /api/v1/admin/officers/assignments/[assignmentId]` | `apps/web/src/app/api/v1/admin/officers/assignments/[assignmentId]/route.ts` |
| Admin | `GET /api/v1/admin/audit-logs` | `apps/web/src/app/api/v1/admin/audit-logs/route.ts` |
| AI (Phase 05) | `POST /api/v1/ai/classify` | `apps/web/src/app/api/v1/ai/classify/route.ts` |
| AI (Phase 05) | `POST /api/v1/ai/priority` | `apps/web/src/app/api/v1/ai/priority/route.ts` |
| AI (Phase 05) | `POST /api/v1/ai/duplicates` | `apps/web/src/app/api/v1/ai/duplicates/route.ts` |
| AI (Phase 05) | `POST /api/v1/ai/related` | `apps/web/src/app/api/v1/ai/related/route.ts` |
| AI (Phase 05) | `GET /api/v1/ai/recommendations` | `apps/web/src/app/api/v1/ai/recommendations/route.ts` |
| AI (Phase 05) | `POST /api/v1/ai/recommendations/[id]/review` | `apps/web/src/app/api/v1/ai/recommendations/[id]/review/route.ts` |
| AI (Phase 05) | `POST /api/v1/ai/recommendations/[id]/regenerate` | `apps/web/src/app/api/v1/ai/recommendations/[id]/regenerate/route.ts` |
| AI (Phase 05) | `GET, POST, PATCH /api/v1/ai/relationships` | `apps/web/src/app/api/v1/ai/relationships/route.ts` |

---

## 3. Android Application Routes (`apps/android/app/`)

Expo Router stack with `AuthProvider` (`apps/android/src/context/AuthContext.tsx`) and `swissPalette` (`apps/android/src/theme/swiss.ts`).

| Route | File | Purpose |
| :--- | :--- | :--- |
| `/` | `apps/android/app/index.tsx` | Entry redirect based on auth state |
| `/(auth)/login` | `apps/android/app/(auth)/login.tsx` | Email/password & Google OAuth login |
| `/(auth)/register` | `apps/android/app/(auth)/register.tsx` | Citizen account registration |
| `/(auth)/forgot-password` | `apps/android/app/(auth)/forgot-password.tsx` | Password reset email request |
| `/(auth)/reset-password` | `apps/android/app/(auth)/reset-password.tsx` | Password update screen |
| `/auth/callback` | `apps/android/app/auth/callback.tsx` | Deep-link `civiclens://auth/callback` handler |
| `/(tabs)` | `apps/android/app/(tabs)/index.tsx` | Home dashboard tab |
| `/(tabs)/submit` | `apps/android/app/(tabs)/submit.tsx` | Submit complaint with GPS, camera/document attachments, AI pre-check |
| `/(tabs)/complaints` | `apps/android/app/(tabs)/complaints.tsx` | Complaint list with scope, status, priority, SLA, and queue filters |
| `/(tabs)/profile` | `apps/android/app/(tabs)/profile.tsx` | User profile editor |
| `/(tabs)/settings` | `apps/android/app/(tabs)/settings.tsx` | Settings & sign out |
| `/complaints/[id]` | `apps/android/app/complaints/[id].tsx` | Complaint detail, attachments, timeline, and status/reopen actions |
| `/notifications` | `apps/android/app/notifications.tsx` | Notifications center |
