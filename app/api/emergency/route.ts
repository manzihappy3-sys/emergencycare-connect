import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createEmergencySchema } from "@/lib/validation/emergency";
import { generateRequestReference } from "@/lib/utils";

export async function GET() {
  try {
    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { data, error } = await supabase
      .from("emergency_requests")
      .select("*")
      .eq("patient_id", user.id)
      .order("created_at", { ascending: false });

    if (error) {
      return NextResponse.json({ error: "Failed to load emergency requests" }, { status: 500 });
    }

    return NextResponse.json({ requests: data ?? [] });
  } catch {
    return NextResponse.json({ error: "Service unavailable" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Please sign in to submit an emergency request." }, { status: 401 });
    }

    const body = await request.json();
    const parsed = createEmergencySchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid request data" },
        { status: 400 }
      );
    }

    const referenceNumber = generateRequestReference();
    const payload = parsed.data;

    const { data: created, error: insertError } = await supabase
      .from("emergency_requests")
      .insert({
        reference_number: referenceNumber,
        patient_id: user.id,
        facility_id: payload.facility_id ?? null,
        emergency_category: payload.emergency_category,
        description: `${payload.patient_name}${payload.contact_phone ? ` (${payload.contact_phone})` : ""}: ${payload.description}`,
        latitude: payload.latitude ?? null,
        longitude: payload.longitude ?? null,
        status: "submitted",
      })
      .select("*")
      .single();

    if (insertError || !created) {
      return NextResponse.json({ error: "Could not save emergency request." }, { status: 500 });
    }

    await supabase.from("notifications").insert({
      user_id: user.id,
      emergency_request_id: created.id,
      title: `Request ${referenceNumber} Submitted`,
      message:
        "Your emergency request has been recorded. Call 112 / 912 immediately if life-threatening; an ambulance is not dispatched until confirmed by an authorized service.",
      read_status: false,
    });

    return NextResponse.json({ request: created }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Unexpected server error" }, { status: 500 });
  }
}
