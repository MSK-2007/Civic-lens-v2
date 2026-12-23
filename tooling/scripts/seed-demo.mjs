import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
import { createClient } from '@supabase/supabase-js';
import {
  buildStatusHistorySteps,
  DEMO_COMPLAINTS,
  DEMO_OFFICERS,
  DEMO_SEED_TAG,
} from './seed-demo-data.mjs';

const require = createRequire(import.meta.url);
const { loadRootEnv } = require('./load-root-env.cjs');

function parseArgs(argv) {
  const execute = argv.includes('--execute');
  const credentialsFile = path.resolve(process.cwd(), '.demo-credentials.local.json');
  return { execute, credentialsFile };
}

function generateTempPassword() {
  return `ClDemo!${crypto.randomBytes(12).toString('base64url')}9a`;
}

async function main() {
  const { execute, credentialsFile } = parseArgs(process.argv.slice(2));
  loadRootEnv(path.resolve(process.cwd()));

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

  if (!supabaseUrl || !serviceRoleKey) {
    console.error(
      'Missing required server environment variables: NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.',
    );
    process.exit(1);
  }

  if (!execute) {
    console.info(
      JSON.stringify(
        {
          mode: 'dry-run',
          targetSupabaseHost: new URL(supabaseUrl).host,
          seedTag: DEMO_SEED_TAG,
          plannedOfficers: DEMO_OFFICERS.length,
          plannedComplaints: DEMO_COMPLAINTS.length,
          message:
            'Dry run only. Re-run with --execute after confirming the target Supabase environment.',
        },
        null,
        2,
      ),
    );
    return;
  }

  const admin = createClient(supabaseUrl, serviceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });

  // 1. Load active departments keyed by code
  const { data: deptRows, error: deptErr } = await admin
    .from('departments')
    .select('id, code, category, name, is_active')
    .eq('is_active', true);

  if (deptErr || !deptRows || deptRows.length === 0) {
    throw new Error(`Failed to load active departments: ${deptErr?.message ?? 'No departments found'}`);
  }

  const deptByCode = new Map(deptRows.map((d) => [d.code, d]));

  // 2. Load existing active citizens (reporters) and an existing administrator (actor)
  const [{ data: citizenRows, error: citErr }, { data: adminRows, error: admErr }] =
    await Promise.all([
      admin
        .from('profiles')
        .select('id, email, full_name')
        .eq('role', 'citizen')
        .eq('is_active', true)
        .order('created_at', { ascending: true }),
      admin
        .from('profiles')
        .select('id, email')
        .eq('role', 'administrator')
        .eq('is_active', true)
        .order('created_at', { ascending: true })
        .limit(1),
    ]);

  if (citErr || !citizenRows || citizenRows.length === 0) {
    throw new Error(
      `Cannot seed demo complaints: no active citizen accounts found (${citErr?.message ?? '0 citizens'}).`,
    );
  }
  if (admErr) {
    throw new Error(`Failed to query administrator profile: ${admErr.message}`);
  }

  const actorAdminId = adminRows?.[0]?.id ?? null;

  // 3. Upsert 10 demo department officers via Supabase Auth Admin API
  const credentialRecords = [];
  const officerByKey = new Map();

  for (const spec of DEMO_OFFICERS) {
    const dept = deptByCode.get(spec.departmentCode);
    if (!dept) {
      throw new Error(`Department ${spec.departmentCode} not found for ${spec.fullName}`);
    }

    const { data: existingProfile, error: lookupErr } = await admin
      .from('profiles')
      .select('id, email, role, is_active')
      .ilike('email', spec.email)
      .maybeSingle();

    if (lookupErr) {
      throw new Error(`Profile lookup failed for ${spec.email}: ${lookupErr.message}`);
    }

    let userId = existingProfile?.id ?? null;
    let tempPassword = null;

    if (existingProfile) {
      if (existingProfile.role === 'administrator') {
        throw new Error(
          `Safety abort: ${spec.email} is an existing administrator and will not be modified.`,
        );
      }

      const { error: updateErr } = await admin
        .from('profiles')
        .update({
          full_name: spec.fullName,
          role: 'department_officer',
          is_active: true,
        })
        .eq('id', existingProfile.id);

      if (updateErr) {
        throw new Error(`Failed to update officer profile ${spec.email}: ${updateErr.message}`);
      }
    } else {
      tempPassword = generateTempPassword();
      const { data: createdAuth, error: authErr } = await admin.auth.admin.createUser({
        email: spec.email,
        password: tempPassword,
        email_confirm: true,
        user_metadata: {
          full_name: spec.fullName,
          demo_seed: DEMO_SEED_TAG,
        },
      });

      if (authErr || !createdAuth?.user) {
        throw new Error(
          `Failed to create auth user for ${spec.email}: ${authErr?.message ?? 'Unknown error'}`,
        );
      }

      userId = createdAuth.user.id;

      const { error: upsertProfErr } = await admin.from('profiles').upsert(
        {
          id: userId,
          email: spec.email,
          full_name: spec.fullName,
          role: 'department_officer',
          is_active: true,
        },
        { onConflict: 'id' },
      );

      if (upsertProfErr) {
        throw new Error(
          `Failed to ensure officer profile for ${spec.email}: ${upsertProfErr.message}`,
        );
      }
    }

    const { error: assignErr } = await admin.from('user_departments').upsert(
      {
        user_id: userId,
        department_id: dept.id,
        is_primary: true,
        is_active: true,
        assigned_by: actorAdminId,
      },
      { onConflict: 'user_id,department_id' },
    );

    if (assignErr) {
      throw new Error(
        `Failed to assign ${spec.email} to ${dept.code}: ${assignErr.message}`,
      );
    }

    officerByKey.set(spec.key, { userId, ...spec, departmentId: dept.id });
    credentialRecords.push({
      key: spec.key,
      fullName: spec.fullName,
      email: spec.email,
      departmentCode: dept.code,
      userId,
      temporaryPassword: tempPassword ?? '(existing account - password unchanged)',
    });
  }

  // Write local-only credentials file (gitignored)
  await fs.writeFile(
    credentialsFile,
    JSON.stringify(
      {
        generatedAt: new Date().toISOString(),
        seedTag: DEMO_SEED_TAG,
        officers: credentialRecords,
      },
      null,
      2,
    ),
    { encoding: 'utf8', mode: 0o600 },
  );

  // 4. Seed 10 realistic Bengaluru complaints idempotently by reference_number
  let complaintsCreated = 0;
  let complaintsSkipped = 0;

  for (let i = 0; i < DEMO_COMPLAINTS.length; i++) {
    const item = DEMO_COMPLAINTS[i];
    const dept = deptByCode.get(item.departmentCode);
    if (!dept) {
      throw new Error(`Department ${item.departmentCode} not found for ${item.referenceNumber}`);
    }

    const { data: existingComplaint, error: existingErr } = await admin
      .from('complaints')
      .select('id, reference_number')
      .eq('reference_number', item.referenceNumber)
      .maybeSingle();

    if (existingErr) {
      throw new Error(`Complaint lookup failed for ${item.referenceNumber}: ${existingErr.message}`);
    }

    if (existingComplaint) {
      complaintsSkipped++;
      continue;
    }

    const reporter = citizenRows[i % citizenRows.length];
    const assignedOfficer = item.officerKey ? officerByKey.get(item.officerKey) : null;
    const createdAt = new Date(Date.now() - item.hoursAgo * 3600 * 1000).toISOString();
    const resolvedAt =
      item.status === 'Resolved'
        ? new Date(Date.now() - Math.max(1, item.hoursAgo - 4) * 3600 * 1000).toISOString()
        : null;

    const { data: insertedComplaint, error: insertErr } = await admin
      .from('complaints')
      .insert({
        reference_number: item.referenceNumber,
        reporter_id: reporter.id,
        department_id: dept.id,
        category: dept.category,
        title: item.title,
        description: item.description,
        status: item.status,
        priority: item.priority,
        latitude: item.latitude,
        longitude: item.longitude,
        address: item.address,
        ward: item.ward,
        current_assignee_id: assignedOfficer?.userId ?? null,
        resolved_at: resolvedAt,
        created_at: createdAt,
      })
      .select('id, reference_number')
      .single();

    if (insertErr || !insertedComplaint) {
      throw new Error(
        `Failed to insert complaint ${item.referenceNumber}: ${insertErr?.message ?? 'Unknown error'}`,
      );
    }

    const complaintId = insertedComplaint.id;

    // Assignment record when assigned
    if (assignedOfficer) {
      const { error: caErr } = await admin.from('complaint_assignments').insert({
        complaint_id: complaintId,
        department_id: dept.id,
        assignee_id: assignedOfficer.userId,
        assigned_by: actorAdminId ?? assignedOfficer.userId,
        notes: `Demo seed assignment (${DEMO_SEED_TAG})`,
        is_active: true,
      });
      if (caErr) {
        throw new Error(`Failed to insert complaint_assignments for ${item.referenceNumber}: ${caErr.message}`);
      }
    }

    // Status history rows
    const historySteps = buildStatusHistorySteps(item.status);
    const historyRows = historySteps.map((step, idx) => ({
      complaint_id: complaintId,
      from_status: step.fromStatus,
      to_status: step.toStatus,
      changed_by:
        step.toStatus === 'Reported'
          ? reporter.id
          : (assignedOfficer?.userId ?? actorAdminId ?? reporter.id),
      reason: step.reason,
      metadata: { demo_seed: DEMO_SEED_TAG, demo_key: item.key, step: idx + 1 },
    }));

    const { error: histErr } = await admin.from('complaint_status_history').insert(historyRows);
    if (histErr) {
      throw new Error(`Failed to insert status history for ${item.referenceNumber}: ${histErr.message}`);
    }

    // Notification rows using existing notification_type enum
    const notificationRows = [
      {
        recipient_id: reporter.id,
        complaint_id: complaintId,
        type: 'complaint_submitted',
        title: `Complaint ${item.referenceNumber} submitted`,
        body: `Your ${dept.name} report "${item.title}" has been logged.`,
        metadata: { demo_seed: DEMO_SEED_TAG, demo_key: item.key },
      },
    ];

    if (assignedOfficer) {
      notificationRows.push({
        recipient_id: assignedOfficer.userId,
        complaint_id: complaintId,
        type: 'complaint_assigned',
        title: `Assigned: ${item.referenceNumber}`,
        body: `You were assigned "${item.title}" (${item.priority} priority).`,
        metadata: { demo_seed: DEMO_SEED_TAG, demo_key: item.key },
      });
    }

    if (item.status === 'In Progress' || item.status === 'Resolved') {
      notificationRows.push({
        recipient_id: reporter.id,
        complaint_id: complaintId,
        type: 'complaint_status_changed',
        title: `Status updated: ${item.referenceNumber}`,
        body: `Your complaint status is now ${item.status}.`,
        metadata: { demo_seed: DEMO_SEED_TAG, demo_key: item.key },
      });
    }

    const { error: notifErr } = await admin.from('notifications').insert(notificationRows);
    if (notifErr) {
      throw new Error(`Failed to insert notifications for ${item.referenceNumber}: ${notifErr.message}`);
    }

    complaintsCreated++;
  }

  console.info(
    JSON.stringify(
      {
        status: 'seeded',
        seedTag: DEMO_SEED_TAG,
        officersProcessed: DEMO_OFFICERS.length,
        complaintsCreated,
        complaintsSkipped,
        credentialsSavedTo: path.basename(credentialsFile),
      },
      null,
      2,
    ),
  );
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : 'Demo seed script failed');
  process.exit(1);
});
