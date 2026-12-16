import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { hasAuthorizedRole } from "@/lib/auth/session";

const approveStaffSchema = z.object({
  userId: z.string().uuid(),
  approve: z.boolean(),
  assignedRole: z.enum(["patient", "caregiver", "healthcare_professional", "facility_admin"]),
  facilityId: z.string().uuid().optional().nullable(),
});

const createFacilitySchema = z.object({
  facility_name: z.string().trim().min(3).max(150),
  facility_type: z.enum(["Referral Hospital", "District Hospital", "Health Centre", "Clinic"]),
  address: z.string().trim().min(3).max(200),
  district: z.string().trim().min(2).max(80),
  province: z.string().trim().min(2).max(80),
  phone: z.string().trim().min(6).max(30),
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180),
  verified: z.boolean().default(true),
});

export async function GET() {
  try {
    const { authorized } = await hasAuthorizedRole(["admin"]);
    if (!authorized) {
      return NextResponse.json({ error: "Forbidden: Admin privileges required." }, { status: 403 });
    }

    const supabase = createClient();
    const [
      { count: usersCount },
      { count: facilitiesCount },
      { count: requestsCount },
      { data: pendingStaff },
      { data: facilities },
      { data: auditLogs },
    ] = await Promise.all([
      supabase.from("profiles").select("*", { count: "exact", head: true }),
      supabase.from("healthcare_facilities").select("*", { count: "exact", head: true }),
      supabase.from("emergency_requests").select("*", { count: "exact", head: true }),
      supabase
        .from("profiles")
        .select("id, full_name, email, phone, role, requested_role, role_approved, created_at")
        .in("requested_role", ["healthcare_professional", "facility_admin"])
        .eq("role_approved", false)
        .order("created_at", { ascending: false }),
      supabase.from("healthcare_facilities").select("*").order("created_at", { ascending: false }),
      supabase.from("audit_logs").select("*").order("created_at", { ascending: false }).limit(25),
    ]);

    return NextResponse.json({
      stats: {
        users: usersCount ?? 0,
        facilities: facilitiesCount ?? 0,
        requests: requestsCount ?? 0,
        pendingApprovals: pendingStaff?.length ?? 0,
      },
      pendingStaff: pendingStaff ?? [],
      facilities: facilities ?? [],
      auditLogs: auditLogs ?? [],
    });
  } catch {
    return NextResponse.json({ error: "Failed to load admin overview" }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    const { authorized, profile } = await hasAuthorizedRole(["admin"]);
    if (!authorized || !profile) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const body = await request.json();
    const parsed = approveStaffSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid approval payload" }, { status: 400 });
    }

    const supabase = createClient();
    const { userId, approve, assignedRole, facilityId } = parsed.data;

    const { error } = await supabase
      .from("profiles")
      .update({
        role: approve ? assignedRole : "patient",
        role_approved: approve,
        facility_id: approve ? facilityId ?? null : null,
        updated_at: new Date().toISOString(),
      })
      .eq("id", userId);

    if (error) {
      return NextResponse.json({ error: "Failed to update staff role" }, { status: 500 });
    }

    await supabase.from("audit_logs").insert({
      actor_id: profile.id,
      action: approve ? "APPROVE_STAFF_ROLE" : "REJECT_STAFF_ROLE",
      target_table: "profiles",
      target_id: userId,
      metadata: { assignedRole, facilityId },
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Unexpected server error" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const { authorized, profile } = await hasAuthorizedRole(["admin"]);
    if (!authorized || !profile) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const body = await request.json();
    const parsed = createFacilitySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid facility data" },
        { status: 400 }
      );
    }

    const supabase = createClient();
    const { data, error } = await supabase
      .from("healthcare_facilities")
      .insert({ ...parsed.data, is_demo: false })
      .select("*")
      .single();

    if (error || !data) {
      return NextResponse.json({ error: "Failed to create facility" }, { status: 500 });
    }

    await supabase.from("audit_logs").insert({
      actor_id: profile.id,
      action: "CREATE_FACILITY",
      target_table: "healthcare_facilities",
      target_id: data.id,
      metadata: { facility_name: data.facility_name },
    });

    return NextResponse.json({ facility: data }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Unexpected server error" }, { status: 500 });
  }
}
