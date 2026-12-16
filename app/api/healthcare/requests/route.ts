import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { hasAuthorizedRole } from "@/lib/auth/session";
import { sendInAppNotification } from "@/lib/notifications/service";

const updateStatusSchema = z.object({
  requestId: z.string().uuid(),
  newStatus: z.enum([
    "submitted",
    "received_by_facility",
    "under_review",
    "accepted_by_facility",
    "referred",
    "closed",
  ]),
  notes: z.string().trim().max(500).optional().nullable(),
});

export async function GET() {
  try {
    const { authorized, profile } = await hasAuthorizedRole([
      "healthcare_professional",
      "facility_admin",
      "admin",
    ]);

    if (!authorized || !profile) {
      return NextResponse.json({ error: "Forbidden: Approved healthcare role required." }, { status: 403 });
    }

    const supabase = createClient();
    let query = supabase
      .from("emergency_requests")
      .select("*")
      .order("created_at", { ascending: false });

    if (profile.role !== "admin") {
      if (!profile.facility_id) {
        return NextResponse.json({ requests: [] });
      }
      query = query.eq("facility_id", profile.facility_id);
    }

    const { data, error } = await query;
    if (error) {
      return NextResponse.json({ error: "Failed to load facility requests" }, { status: 500 });
    }

    return NextResponse.json({ requests: data ?? [] });
  } catch {
    return NextResponse.json({ error: "Service unavailable" }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    const { authorized, profile } = await hasAuthorizedRole([
      "healthcare_professional",
      "facility_admin",
      "admin",
    ]);

    if (!authorized || !profile) {
      return NextResponse.json({ error: "Forbidden: Approved healthcare role required." }, { status: 403 });
    }

    const body = await request.json();
    const parsed = updateStatusSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid status update payload" }, { status: 400 });
    }

    const supabase = createClient();
    const { requestId, newStatus, notes } = parsed.data;

    const { data: existing, error: fetchErr } = await supabase
      .from("emergency_requests")
      .select("*")
      .eq("id", requestId)
      .single();

    if (fetchErr || !existing) {
      return NextResponse.json({ error: "Emergency request not found" }, { status: 404 });
    }

    if (profile.role !== "admin" && existing.facility_id !== profile.facility_id) {
      return NextResponse.json({ error: "Forbidden: Request belongs to another facility" }, { status: 403 });
    }

    const { data: updated, error: updateErr } = await supabase
      .from("emergency_requests")
      .update({
        status: newStatus,
        updated_at: new Date().toISOString(),
      })
      .eq("id", requestId)
      .select("*")
      .single();

    if (updateErr || !updated) {
      return NextResponse.json({ error: "Failed to update request status" }, { status: 500 });
    }

    await supabase.from("emergency_updates").insert({
      emergency_request_id: requestId,
      updated_by: profile.id,
      previous_status: existing.status,
      new_status: newStatus,
      notes: notes || null,
    });

    await sendInAppNotification(supabase, {
      userId: existing.patient_id,
      emergencyRequestId: requestId,
      title: `Request ${existing.reference_number} Updated`,
      message: `Facility status changed from ${existing.status.replace(/_/g, " ")} to ${newStatus.replace(/_/g, " ")}.${notes ? ` Note: ${notes}` : ""}`,
    });

    return NextResponse.json({ request: updated });
  } catch {
    return NextResponse.json({ error: "Unexpected server error" }, { status: 500 });
  }
}
