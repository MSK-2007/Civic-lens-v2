import { afterEach, describe, expect, it, vi } from 'vitest';
import { NextRequest } from 'next/server';
import { DEPARTMENT_SEED_DATA } from '@civiclens/business-logic';

/**
 * Phase 02 Complaint Lifecycle Reliability Test Suite
 *
 * Exercises the real Next.js API route handlers (`POST /api/v1/complaints`,
 * `GET /api/v1/complaints`, `GET /api/v1/complaints/[id]`,
 * `POST /api/v1/complaints/[id]/assign`, `PATCH /api/v1/complaints/[id]/status`)
 * against a stateful in-memory store that enforces the exact RLS visibility
 * rules from `20261208000300_phase03_core_complaints.sql`.
 *
 * NOTE: Live Supabase integration is not executed here because `.env` / live
 * Supabase credentials are not configured in this workspace.
 */

const mocks = vi.hoisted(() => {
  const ROADS_DEPT_ID = '10000000-0000-4000-8000-000000000001';
  const WATER_DEPT_ID = '10000000-0000-4000-8000-000000000003';
  const CITIZEN_A_ID = '11111111-1111-4111-8111-111111111111';
  const CITIZEN_B_ID = '22222222-2222-4222-8222-222222222222';
  const OFFICER_ROADS_ID = '33333333-3333-4333-8333-333333333333';
  const OFFICER_WATER_ID = '33333333-3333-4333-8333-444444444444';
  const ADMIN_ID = '44444444-4444-4444-8444-444444444444';
  const profiles: Record<string, Record<string, unknown>> = {
    [CITIZEN_A_ID]: {
      id: CITIZEN_A_ID,
      email: 'citizen.a@example.com',
      full_name: 'Citizen A',
      phone: null,
      avatar_url: null,
      role: 'citizen',
      is_active: true,
      created_at: '2026-12-01T00:00:00.000Z',
      updated_at: '2026-12-01T00:00:00.000Z',
    },
    [CITIZEN_B_ID]: {
      id: CITIZEN_B_ID,
      email: 'citizen.b@example.com',
      full_name: 'Citizen B',
      phone: null,
      avatar_url: null,
      role: 'citizen',
      is_active: true,
      created_at: '2026-12-01T00:00:00.000Z',
      updated_at: '2026-12-01T00:00:00.000Z',
    },
    [OFFICER_ROADS_ID]: {
      id: OFFICER_ROADS_ID,
      email: 'officer.roads@example.com',
      full_name: 'Roads Officer',
      phone: null,
      avatar_url: null,
      role: 'department_officer',
      is_active: true,
      created_at: '2026-12-01T00:00:00.000Z',
      updated_at: '2026-12-01T00:00:00.000Z',
    },
    [OFFICER_WATER_ID]: {
      id: OFFICER_WATER_ID,
      email: 'officer.water@example.com',
      full_name: 'Water Officer',
      phone: null,
      avatar_url: null,
      role: 'department_officer',
      is_active: true,
      created_at: '2026-12-01T00:00:00.000Z',
      updated_at: '2026-12-01T00:00:00.000Z',
    },
    [ADMIN_ID]: {
      id: ADMIN_ID,
      email: 'admin@example.com',
      full_name: 'System Admin',
      phone: null,
      avatar_url: null,
      role: 'administrator',
      is_active: true,
      created_at: '2026-12-01T00:00:00.000Z',
      updated_at: '2026-12-01T00:00:00.000Z',
    },
  };

  const memberships: Array<Record<string, unknown>> = [
    {
      id: '99999999-0001-4000-8000-000000000001',
      user_id: OFFICER_ROADS_ID,
      department_id: ROADS_DEPT_ID,
      is_primary: true,
      is_active: true,
      assigned_by: ADMIN_ID,
      created_at: '2026-12-01T00:00:00.000Z',
      updated_at: '2026-12-01T00:00:00.000Z',
    },
    {
      id: '99999999-0002-4000-8000-000000000002',
      user_id: OFFICER_WATER_ID,
      department_id: WATER_DEPT_ID,
      is_primary: true,
      is_active: true,
      assigned_by: ADMIN_ID,
      created_at: '2026-12-01T00:00:00.000Z',
      updated_at: '2026-12-01T00:00:00.000Z',
    },
  ];

  const DEPT_ROWS = [
    {
      id: ROADS_DEPT_ID,
      category: 'roads_infrastructure',
      slug: 'roads',
      name: 'Roads & Infrastructure',
      code: 'ROADS',
      description: 'Roads and potholes',
      sla_target_hours: 48,
      is_active: true,
      created_at: '2026-12-01T00:00:00.000Z',
      updated_at: '2026-12-01T00:00:00.000Z',
    },
    {
      id: WATER_DEPT_ID,
      category: 'water_drainage',
      slug: 'water',
      name: 'Water & Drainage',
      code: 'WATER',
      description: 'Water supply and drains',
      sla_target_hours: 12,
      is_active: true,
      created_at: '2026-12-01T00:00:00.000Z',
      updated_at: '2026-12-01T00:00:00.000Z',
    },
  ];

  const db = {
    currentUserId: null as string | null,
    seq: 1,
    complaints: [] as StoreComplaint[],
    history: [] as Array<Record<string, unknown>>,
    assignments: [] as Array<Record<string, unknown>>,
    notifications: [] as Array<Record<string, unknown>>,
  };

  const canActorViewComplaint = (actorId: string | null, c: StoreComplaint) => {
    if (!actorId) return false;
    const actor = profiles[actorId];
    if (!actor || actor.is_active !== true) return false;
    if (actor.role === 'administrator') return true;
    if (c.reporter_id === actorId) return true;
    if (actor.role === 'department_officer') {
      return memberships.some(
        (m) => m.user_id === actorId && m.department_id === c.department_id && m.is_active === true,
      );
    }
    return false;
  };

  const buildTableQuery = (table: string, isAdminClient: boolean) => {
    const filters: Array<(row: Record<string, unknown>) => boolean> = [];
    let countMode = false;

    const applyVisibleRows = (): Array<Record<string, unknown>> => {
      let rows: Array<Record<string, unknown>> = [];
      if (table === 'profiles') {
        rows = Object.values(profiles);
      } else if (table === 'user_departments') {
        rows = memberships;
      } else if (table === 'departments') {
        rows = DEPT_ROWS;
      } else if (table === 'complaints') {
        rows = (isAdminClient
          ? db.complaints
          : db.complaints.filter((c) => canActorViewComplaint(db.currentUserId, c))) as unknown as Array<
          Record<string, unknown>
        >;
      } else if (table === 'complaint_status_history') {
        rows = db.history;
      } else if (table === 'complaint_assignments') {
        rows = db.assignments;
      } else if (table === 'complaint_attachments') {
        rows = [];
      } else if (table === 'notifications') {
        rows = db.notifications;
      }
      return rows.filter((r) => filters.every((f) => f(r)));
    };

    const chain: Record<string, unknown> = {
      select: (_cols?: string, opts?: { count?: string; head?: boolean }) => {
        if (opts?.count === 'exact') countMode = true;
        return chain;
      },
      eq: (col: string, val: unknown) => {
        filters.push((r) => r[col] === val);
        return chain;
      },
      in: (col: string, vals: unknown[]) => {
        filters.push((r) => vals.includes(r[col]));
        return chain;
      },
      is: (col: string, val: unknown) => {
        filters.push((r) => r[col] === val);
        return chain;
      },
      gt: (col: string, val: number) => {
        filters.push((r) => Number(r[col] ?? 0) > val);
        return chain;
      },
      gte: () => chain,
      lte: () => chain,
      or: () => chain,
      order: () => chain,
      range: async (from: number, to: number) => {
        const matched = applyVisibleRows();
        return {
          data: matched.slice(from, to + 1),
          count: countMode ? matched.length : null,
          error: null,
        };
      },
      single: async () => {
        const matched = applyVisibleRows();
        if (matched.length === 0) {
          return { data: null, error: { message: 'Row not found' } };
        }
        return { data: matched[0], error: null };
      },
      maybeSingle: async () => {
        const matched = applyVisibleRows();
        return { data: matched[0] ?? null, error: null };
      },
      then: (resolve: (v: unknown) => void) => {
        const matched = applyVisibleRows();
        resolve({ data: matched, count: countMode ? matched.length : null, error: null });
      },
    };
    return chain;
  };

  const mockRpc = vi.fn(async (fn: string, args: Record<string, unknown>) => {
    const actorId = db.currentUserId;
    if (!actorId) return { data: null, error: { message: 'Authentication required.' } };
    const actor = profiles[actorId];

    if (fn === 'create_complaint_with_history') {
      const dept = DEPT_ROWS.find((d) => d.category === args.p_category);
      if (!dept) return { data: null, error: { message: 'Target department does not exist.' } };
      const now = new Date().toISOString();
      const id = `55555555-0000-4000-8000-${String(db.seq).padStart(12, '0')}`;
      const ref = `CL-2026-${String(db.seq++).padStart(6, '0')}`;
      const row: StoreComplaint = {
        id,
        reference_number: ref,
        reporter_id: actorId,
        department_id: dept.id,
        category: dept.category,
        title: String(args.p_title).trim(),
        description: String(args.p_description).trim(),
        status: 'Reported',
        priority: 'Medium',
        latitude: Number(args.p_latitude),
        longitude: Number(args.p_longitude),
        address: (args.p_address as string | null) ?? null,
        ward: (args.p_ward as string | null) ?? null,
        current_assignee_id: null,
        sla_due_at: new Date(Date.now() + dept.sla_target_hours * 3600 * 1000).toISOString(),
        escalated_at: null,
        escalation_level: 0,
        escalation_reason: null,
        resolved_at: null,
        created_at: now,
        updated_at: now,
      };
      db.complaints.push(row);
      db.history.push({
        id: crypto.randomUUID(),
        complaint_id: id,
        from_status: null,
        to_status: 'Reported',
        changed_by: actorId,
        reason: 'Complaint submitted',
        metadata: { referenceNumber: ref, departmentCode: dept.code },
        created_at: now,
      });
      db.notifications.push({
        id: crypto.randomUUID(),
        recipient_id: actorId,
        complaint_id: id,
        type: 'complaint_submitted',
        title: `Complaint ${ref} submitted`,
        body: `Your issue was routed to ${dept.name}.`,
        metadata: { referenceNumber: ref },
        is_read: false,
        read_at: null,
        created_at: now,
      });
      return { data: row, error: null };
    }

    if (fn === 'assign_complaint_to_officer') {
      const complaint = db.complaints.find((c) => c.id === args.p_complaint_id);
      if (!complaint) return { data: null, error: { message: 'Complaint does not exist.' } };
      if (actor?.role !== 'administrator') {
        const isMember = memberships.some(
          (m) =>
            m.user_id === actorId && m.department_id === complaint.department_id && m.is_active,
        );
        if (!isMember) return { data: null, error: { message: 'Forbidden: not authorized.' } };
      }
      const assigneeId = String(args.p_assignee_id);
      const now = new Date().toISOString();
      for (const a of db.assignments) {
        if (a.complaint_id === complaint.id && a.is_active) {
          a.is_active = false;
          a.unassigned_at = now;
        }
      }
      const assignment = {
        id: crypto.randomUUID(),
        complaint_id: complaint.id,
        department_id: complaint.department_id,
        assignee_id: assigneeId,
        assigned_by: actorId,
        notes: (args.p_notes as string | null) ?? null,
        is_active: true,
        assigned_at: now,
        unassigned_at: null,
      };
      db.assignments.push(assignment);
      const prevStatus = complaint.status;
      if (['Reported', 'Under Review', 'Reopened'].includes(prevStatus)) {
        complaint.status = 'Assigned';
        db.history.push({
          id: crypto.randomUUID(),
          complaint_id: complaint.id,
          from_status: prevStatus,
          to_status: 'Assigned',
          changed_by: actorId,
          reason: (args.p_notes as string | null) ?? 'Assigned to officer',
          metadata: { assigneeId, assignmentId: assignment.id },
          created_at: now,
        });
      }
      complaint.current_assignee_id = assigneeId;
      complaint.updated_at = now;
      return { data: assignment, error: null };
    }

    if (fn === 'transition_complaint_status') {
      const complaint = db.complaints.find((c) => c.id === args.p_complaint_id);
      if (!complaint) return { data: null, error: { message: 'Complaint does not exist.' } };
      const toStatus = String(args.p_to_status);
      const prevStatus = complaint.status;
      const now = new Date().toISOString();
      complaint.status = toStatus;
      complaint.updated_at = now;
      if (toStatus === 'Resolved') complaint.resolved_at = now;
      if (toStatus === 'Reopened') complaint.resolved_at = null;
      db.history.push({
        id: crypto.randomUUID(),
        complaint_id: complaint.id,
        from_status: prevStatus,
        to_status: toStatus,
        changed_by: actorId,
        reason: (args.p_reason as string | null) ?? null,
        metadata: { actorRole: actor?.role },
        created_at: now,
      });
      if (complaint.reporter_id !== actorId) {
        db.notifications.push({
          id: crypto.randomUUID(),
          recipient_id: complaint.reporter_id,
          complaint_id: complaint.id,
          type: 'complaint_status_changed',
          title: `Complaint ${complaint.reference_number} is now ${toStatus}`,
          body: `Status updated from ${prevStatus} to ${toStatus}.`,
          metadata: { fromStatus: prevStatus, toStatus },
          is_read: false,
          read_at: null,
          created_at: now,
        });
      }
      return { data: complaint, error: null };
    }

    return { data: null, error: { message: `Unhandled RPC ${fn}` } };
  });

  const makeClient = (isAdminClient: boolean) => ({
    auth: {
      getUser: vi.fn(async () =>
        db.currentUserId
          ? { data: { user: { id: db.currentUserId } }, error: null }
          : { data: { user: null }, error: { message: 'No session' } },
      ),
    },
    from: vi.fn((table: string) => buildTableQuery(table, isAdminClient)),
    rpc: mockRpc,
    storage: {
      from: vi.fn(() => ({
        createSignedUrls: vi.fn(async () => ({ data: [], error: null })),
      })),
    },
  });

  return {
    db,
    makeClient,
    ids: {
      ROADS_DEPT_ID,
      WATER_DEPT_ID,
      CITIZEN_A_ID,
      CITIZEN_B_ID,
      OFFICER_ROADS_ID,
      OFFICER_WATER_ID,
      ADMIN_ID,
    },
  };
});

interface StoreComplaint {
  id: string;
  reference_number: string;
  reporter_id: string;
  department_id: string;
  category: string;
  title: string;
  description: string;
  status: string;
  priority: string;
  latitude: number;
  longitude: number;
  address: string | null;
  ward: string | null;
  current_assignee_id: string | null;
  sla_due_at: string;
  escalated_at: string | null;
  escalation_level: number;
  escalation_reason: string | null;
  resolved_at: string | null;
  created_at: string;
  updated_at: string;
}

const {
  CITIZEN_A_ID,
  CITIZEN_B_ID,
  OFFICER_ROADS_ID,
  OFFICER_WATER_ID,
  ADMIN_ID,
} = mocks.ids;

vi.mock('next/headers', () => ({
  cookies: vi.fn(async () => ({
    getAll: () => [],
    set: vi.fn(),
  })),
}));

vi.mock('@civiclens/shared/supabase-server', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@civiclens/shared/supabase-server')>();
  return {
    ...actual,
    createServerSupabaseClient: vi.fn(async () => mocks.makeClient(false)),
    createAdminSupabaseClient: vi.fn(() => mocks.makeClient(true)),
  };
});

import { GET as listComplaints, POST as createComplaint } from '@/app/api/v1/complaints/route';
import { GET as getComplaintDetail } from '@/app/api/v1/complaints/[id]/route';
import { POST as assignComplaint } from '@/app/api/v1/complaints/[id]/assign/route';
import { PATCH as updateStatus } from '@/app/api/v1/complaints/[id]/status/route';

describe('Phase 02 — End-to-End Complaint Lifecycle & RLS Isolation', () => {
  afterEach(() => {
    mocks.db.currentUserId = null;
    mocks.db.seq = 1;
    mocks.db.complaints = [];
    mocks.db.history = [];
    mocks.db.assignments = [];
    mocks.db.notifications = [];
  });

  it('executes full lifecycle: submit → persist + history → admin queue → isolation → assign → progress → resolve → reopen', async () => {
    // 1 & 2. Citizen A submits a Roads complaint → persisted with initial status history
    mocks.db.currentUserId = CITIZEN_A_ID;
    const createRes = await createComplaint(
      new NextRequest('http://localhost:3000/api/v1/complaints', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          category: 'roads_infrastructure',
          title: 'Deep pothole near Ward 14 school gate',
          description: 'Large pothole causing waterlogging and two-wheeler accidents daily.',
          location: {
            latitude: 28.6139,
            longitude: 77.209,
            address: 'Main Market Road',
            ward: 'Ward 14',
          },
        }),
      }),
    );
    expect(createRes.status).toBe(201);
    const createdJson = (await createRes.json()) as {
      data: { complaint: { id: string; referenceNumber: string; status: string } };
    };
    const complaintId = createdJson.data.complaint.id;
    expect(createdJson.data.complaint.status).toBe('Reported');
    expect(mocks.db.history).toHaveLength(1);
    expect(mocks.db.history[0]?.to_status).toBe('Reported');

    // 3. Administrator immediately sees Citizen A's complaint in admin queue (scope=all)
    mocks.db.currentUserId = ADMIN_ID;
    const adminQueueRes = await listComplaints(
      new NextRequest('http://localhost:3000/api/v1/complaints?scope=all&page=1&pageSize=15'),
    );
    expect(adminQueueRes.status).toBe(200);
    const adminQueueJson = (await adminQueueRes.json()) as {
      data: { items: Array<{ complaint: { id: string } }>; total: number };
    };
    expect(adminQueueJson.data.total).toBe(1);
    expect(adminQueueJson.data.items[0]?.complaint.id).toBe(complaintId);

    // 4. Citizen isolation: Citizen B cannot list or view Citizen A's complaint
    mocks.db.currentUserId = CITIZEN_B_ID;
    const citizenBListRes = await listComplaints(
      new NextRequest('http://localhost:3000/api/v1/complaints?scope=mine'),
    );
    const citizenBListJson = (await citizenBListRes.json()) as { data: { total: number } };
    expect(citizenBListJson.data.total).toBe(0);

    const citizenBDetailRes = await getComplaintDetail(
      new NextRequest(`http://localhost:3000/api/v1/complaints/${complaintId}`),
      { params: Promise.resolve({ id: complaintId }) },
    );
    expect([403, 404]).toContain(citizenBDetailRes.status);

    // 5. Department officer isolation: Water officer cannot access Roads complaint
    mocks.db.currentUserId = OFFICER_WATER_ID;
    const waterOfficerDetailRes = await getComplaintDetail(
      new NextRequest(`http://localhost:3000/api/v1/complaints/${complaintId}`),
      { params: Promise.resolve({ id: complaintId }) },
    );
    expect([403, 404]).toContain(waterOfficerDetailRes.status);

    // 6. Admin assigns the Roads complaint to Roads Officer
    mocks.db.currentUserId = ADMIN_ID;
    const assignRes = await assignComplaint(
      new NextRequest(`http://localhost:3000/api/v1/complaints/${complaintId}/assign`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          assigneeId: OFFICER_ROADS_ID,
          notes: 'Dispatching ward roads crew.',
        }),
      }),
      { params: Promise.resolve({ id: complaintId }) },
    );
    expect(assignRes.status).toBe(201);

    // 7 & 9. Roads Officer transitions Assigned → In Progress → Resolved
    mocks.db.currentUserId = OFFICER_ROADS_ID;
    const progressRes = await updateStatus(
      new NextRequest(`http://localhost:3000/api/v1/complaints/${complaintId}/status`, {
        method: 'PATCH',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ toStatus: 'In Progress', reason: 'Crew on site.' }),
      }),
      { params: Promise.resolve({ id: complaintId }) },
    );
    expect(progressRes.status).toBe(200);

    const resolveRes = await updateStatus(
      new NextRequest(`http://localhost:3000/api/v1/complaints/${complaintId}/status`, {
        method: 'PATCH',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ toStatus: 'Resolved', reason: 'Pothole patched and leveled.' }),
      }),
      { params: Promise.resolve({ id: complaintId }) },
    );
    expect(resolveRes.status).toBe(200);
    const resolvedJson = (await resolveRes.json()) as {
      data: { complaint: { status: string; resolvedAt: string | null } };
    };
    expect(resolvedJson.data.complaint.status).toBe('Resolved');
    expect(resolvedJson.data.complaint.resolvedAt).toBeTruthy();

    // 8. Citizen A sees updated Resolved status, chronological history, and notifications
    mocks.db.currentUserId = CITIZEN_A_ID;
    const citizenDetailRes = await getComplaintDetail(
      new NextRequest(`http://localhost:3000/api/v1/complaints/${complaintId}`),
      { params: Promise.resolve({ id: complaintId }) },
    );
    expect(citizenDetailRes.status).toBe(200);
    const citizenDetailJson = (await citizenDetailRes.json()) as {
      data: {
        complaint: { status: string };
        statusHistory: Array<{ toStatus: string }>;
      };
    };
    expect(citizenDetailJson.data.complaint.status).toBe('Resolved');
    expect(citizenDetailJson.data.statusHistory.map((h) => h.toStatus)).toEqual([
      'Reported',
      'Assigned',
      'In Progress',
      'Resolved',
    ]);
    expect(mocks.db.notifications.some((n) => n.recipient_id === CITIZEN_A_ID)).toBe(true);

    // 10. Citizen A reopens the Resolved complaint with a valid reason
    const reopenRes = await updateStatus(
      new NextRequest(`http://localhost:3000/api/v1/complaints/${complaintId}/status`, {
        method: 'PATCH',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          toStatus: 'Reopened',
          reason: 'Patch collapsed again after rain.',
        }),
      }),
      { params: Promise.resolve({ id: complaintId }) },
    );
    expect(reopenRes.status).toBe(200);
    const reopenedJson = (await reopenRes.json()) as {
      data: { complaint: { status: string; resolvedAt: string | null } };
    };
    expect(reopenedJson.data.complaint.status).toBe('Reopened');
    expect(reopenedJson.data.complaint.resolvedAt).toBeNull();
  });
});
