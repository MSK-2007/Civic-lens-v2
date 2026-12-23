import type { Department, UserRole } from '@civiclens/types';
import { AppApiError } from '@civiclens/shared';
import { createAdminSupabaseClient } from '@civiclens/shared/supabase-server';
import { assertPermission, requireAuthenticatedUser, withApiHandler } from '@/lib/api-handler';

export const dynamic = 'force-dynamic';

export const GET = withApiHandler(async ({ request }) => {
  const { authContext } = await requireAuthenticatedUser(request);
  assertPermission(authContext, 'admin:departments_assign');

  const admin = createAdminSupabaseClient();

  const [{ data: depts, error: deptError }, { data: assignments, error: assignError }] =
    await Promise.all([
      admin
        .from('departments')
        .select(
          'id, category, slug, name, code, description, sla_target_hours, is_active, created_at, updated_at',
        )
        .order('name', { ascending: true }),
      admin
        .from('user_departments')
        .select('id, user_id, department_id, is_primary, is_active')
        .eq('is_active', true),
    ]);

  if (deptError || assignError) {
    throw new AppApiError('INTERNAL_ERROR', 'Failed to load departments and officer assignments.');
  }

  const userIds = [...new Set((assignments ?? []).map((a) => a.user_id))];
  const profileMap = new Map<
    string,
    { full_name: string; email: string; role: UserRole; is_active: boolean }
  >();

  if (userIds.length > 0) {
    const { data: profiles, error: profileError } = await admin
      .from('profiles')
      .select('id, full_name, email, role, is_active')
      .in('id', userIds);

    if (profileError) {
      throw new AppApiError('INTERNAL_ERROR', 'Failed to load assigned officer profiles.');
    }

    for (const p of profiles ?? []) {
      profileMap.set(p.id, {
        full_name: p.full_name,
        email: p.email,
        role: p.role as UserRole,
        is_active: p.is_active,
      });
    }
  }

  const departments = (depts ?? []).map((d) => {
    const department: Department = {
      id: d.id,
      category: d.category,
      slug: d.slug,
      name: d.name,
      code: d.code,
      description: d.description,
      slaTargetHours: d.sla_target_hours,
      isActive: d.is_active,
      createdAt: d.created_at,
      updatedAt: d.updated_at,
    };

    const seenUserIds = new Set<string>();
    const officers: Array<{
      assignmentId: string;
      userId: string;
      fullName: string;
      email: string;
      isPrimary: boolean;
      isUserActive: boolean;
    }> = [];

    for (const a of assignments ?? []) {
      if (a.department_id !== d.id || !a.is_active) {
        continue;
      }
      if (seenUserIds.has(a.user_id)) {
        continue;
      }
      const profile = profileMap.get(a.user_id);
      if (!profile || !profile.is_active || profile.role !== 'department_officer') {
        continue;
      }

      seenUserIds.add(a.user_id);
      officers.push({
        assignmentId: a.id,
        userId: a.user_id,
        fullName: profile.full_name,
        email: profile.email,
        isPrimary: a.is_primary,
        isUserActive: profile.is_active,
      });
    }

    return {
      department,
      activeOfficerCount: officers.length,
      officers,
    };
  });

  return { data: { departments } };
});
