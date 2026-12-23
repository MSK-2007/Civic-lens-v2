import { afterEach, describe, expect, it, vi } from 'vitest';
import { NextRequest } from 'next/server';
import {
  buildStatusHistorySteps,
  DEMO_COMPLAINTS,
  DEMO_OFFICERS,
} from '../tooling/scripts/seed-demo-data.mjs';

const mocks = vi.hoisted(() => {
  const mockAuthGetUser = vi.fn();
  const mockProfileSingle = vi.fn();
  const mockDepartmentsOrder = vi.fn();
  const mockAssignmentsEqActive = vi.fn();
  const mockProfilesIn = vi.fn();

  const mockServerSupabase = {
    auth: { getUser: mockAuthGetUser },
    from: vi.fn((table: string) => {
      if (table === 'profiles') {
        return {
          select: () => ({
            eq: () => ({
              single: mockProfileSingle,
            }),
          }),
        };
      }
      return {
        select: () => ({
          eq: () => ({
            eq: vi.fn(async () => ({ data: [], error: null })),
          }),
        }),
      };
    }),
  };

  const mockAdminSupabase = {
    from: vi.fn((table: string) => {
      if (table === 'departments') {
        return {
          select: () => ({
            order: mockDepartmentsOrder,
          }),
        };
      }
      if (table === 'user_departments') {
        return {
          select: () => ({
            eq: mockAssignmentsEqActive,
          }),
        };
      }
      if (table === 'profiles') {
        return {
          select: () => ({
            in: mockProfilesIn,
          }),
        };
      }
      throw new Error(`Unexpected admin table: ${table}`);
    }),
  };

  return {
    mockAuthGetUser,
    mockProfileSingle,
    mockDepartmentsOrder,
    mockAssignmentsEqActive,
    mockProfilesIn,
    mockServerSupabase,
    mockAdminSupabase,
  };
});

vi.mock('next/headers', () => ({
  cookies: vi.fn(async () => ({
    getAll: () => [],
    set: vi.fn(),
  })),
}));

vi.mock('@civiclens/shared/supabase-server', () => ({
  createServerSupabaseClient: vi.fn(async () => mocks.mockServerSupabase),
  createAdminSupabaseClient: vi.fn(() => mocks.mockAdminSupabase),
}));

import { GET as getAdminDepartments } from '../apps/web/src/app/api/v1/admin/departments/route';

describe('Department Staffing & Demo Seed Verification', () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  it('calculates active officer counts accurately, excluding inactive officers and counting multi-dept officers once per department', async () => {
    mocks.mockAuthGetUser.mockResolvedValue({
      data: { user: { id: 'admin-1', email: 'admin@civiclens.local' } },
      error: null,
    });
    mocks.mockProfileSingle.mockResolvedValue({
      data: {
        id: 'admin-1',
        email: 'admin@civiclens.local',
        full_name: 'Admin User',
        phone: null,
        avatar_url: null,
        role: 'administrator',
        is_active: true,
        created_at: '2026-01-01T00:00:00Z',
        updated_at: '2026-01-01T00:00:00Z',
      },
      error: null,
    });

    mocks.mockDepartmentsOrder.mockResolvedValue({
      data: [
        {
          id: 'dept-elec',
          category: 'electricity_streetlights',
          slug: 'electricity',
          name: 'Electricity & Streetlights',
          code: 'ELEC',
          description: 'Streetlights and municipal electrical safety.',
          sla_target_hours: 18,
          is_active: true,
          created_at: '2026-01-01T00:00:00Z',
          updated_at: '2026-01-01T00:00:00Z',
        },
        {
          id: 'dept-roads',
          category: 'roads_infrastructure',
          slug: 'roads',
          name: 'Roads & Infrastructure',
          code: 'ROADS',
          description: 'Potholes and road maintenance.',
          sla_target_hours: 48,
          is_active: true,
          created_at: '2026-01-01T00:00:00Z',
          updated_at: '2026-01-01T00:00:00Z',
        },
      ],
      error: null,
    });

    mocks.mockAssignmentsEqActive.mockResolvedValue({
      data: [
        // Active officer in ELEC & ROADS (multi-dept: counted once per department)
        {
          id: 'a-1',
          user_id: 'off-active-1',
          department_id: 'dept-elec',
          is_primary: true,
          is_active: true,
        },
        {
          id: 'a-2',
          user_id: 'off-active-1',
          department_id: 'dept-roads',
          is_primary: false,
          is_active: true,
        },
        // Inactive officer must be excluded
        {
          id: 'a-3',
          user_id: 'off-inactive',
          department_id: 'dept-elec',
          is_primary: true,
          is_active: true,
        },
        // Non-officer role must be excluded
        {
          id: 'a-4',
          user_id: 'citizen-user',
          department_id: 'dept-roads',
          is_primary: true,
          is_active: true,
        },
      ],
      error: null,
    });

    mocks.mockProfilesIn.mockResolvedValue({
      data: [
        {
          id: 'off-active-1',
          full_name: 'Demo Officer 01',
          email: 'demo.officer01@demo.civiclens.local',
          role: 'department_officer',
          is_active: true,
        },
        {
          id: 'off-inactive',
          full_name: 'Inactive Officer',
          email: 'inactive@demo.civiclens.local',
          role: 'department_officer',
          is_active: false,
        },
        {
          id: 'citizen-user',
          full_name: 'Citizen Account',
          email: 'citizen@demo.civiclens.local',
          role: 'citizen',
          is_active: true,
        },
      ],
      error: null,
    });

    const req = new NextRequest('http://localhost:3000/api/v1/admin/departments', {
      headers: { authorization: 'Bearer test-token' },
    });
    const res = await getAdminDepartments(req);
    expect(res.status).toBe(200);

    const body = await res.json();
    const byCode = new Map<string, { activeOfficerCount: number; officers: Array<{ userId: string }> }>(
      body.data.departments.map((d: { department: { code: string }; activeOfficerCount: number; officers: Array<{ userId: string }> }) => [
        d.department.code,
        d,
      ]),
    );

    expect(byCode.get('ELEC')?.activeOfficerCount).toBe(1);
    expect(byCode.get('ELEC')?.officers.map((o) => o.userId)).toEqual(['off-active-1']);
    expect(byCode.get('ROADS')?.activeOfficerCount).toBe(1);
    expect(byCode.get('ROADS')?.officers.map((o) => o.userId)).toEqual(['off-active-1']);
  });

  it('defines 10 demo officers with exact department staffing distribution', () => {
    expect(DEMO_OFFICERS).toHaveLength(10);

    const counts = DEMO_OFFICERS.reduce<Record<string, number>>((acc, o) => {
      acc[o.departmentCode] = (acc[o.departmentCode] ?? 0) + 1;
      return acc;
    }, {});

    expect(counts).toEqual({
      ELEC: 2,
      ENV: 2,
      ROADS: 2,
      TRAF: 2,
      WASTE: 1,
      WATER: 1,
    });

    const emails = new Set(DEMO_OFFICERS.map((o) => o.email));
    expect(emails.size).toBe(10);
  });

  it('defines 10 realistic Bengaluru demo complaints across all 6 departments, 4 priorities, and 4 statuses', () => {
    expect(DEMO_COMPLAINTS).toHaveLength(10);

    const departments = new Set(DEMO_COMPLAINTS.map((c) => c.departmentCode));
    expect(departments).toEqual(new Set(['ROADS', 'WATER', 'ELEC', 'TRAF', 'WASTE', 'ENV']));

    const priorities = new Set(DEMO_COMPLAINTS.map((c) => c.priority));
    expect(priorities).toEqual(new Set(['Low', 'Medium', 'High', 'Critical']));

    const statuses = new Set(DEMO_COMPLAINTS.map((c) => c.status));
    expect(statuses).toEqual(new Set(['Reported', 'Assigned', 'In Progress', 'Resolved']));

    for (const c of DEMO_COMPLAINTS) {
      expect(c.referenceNumber).toMatch(/^CL-\d{4}-\d{6,}$/);
      expect(c.latitude).toBeGreaterThan(12.8);
      expect(c.latitude).toBeLessThan(13.2);
      expect(c.longitude).toBeGreaterThan(77.4);
      expect(c.longitude).toBeLessThan(77.85);
      const history = buildStatusHistorySteps(c.status);
      expect(history[0].toStatus).toBe('Reported');
      expect(history[history.length - 1].toStatus).toBe(c.status);
    }
  });
});
