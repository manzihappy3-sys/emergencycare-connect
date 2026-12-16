import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { updateProfileSchema } from "@/lib/validation/emergency";

export async function GET() {
  try {
    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const [{ data: profile }, { data: contacts }] = await Promise.all([
      supabase.from("profiles").select("*").eq("id", user.id).single(),
      supabase.from("emergency_contacts").select("*").eq("user_id", user.id).order("created_at"),
    ]);

    return NextResponse.json({ profile, contacts: contacts ?? [] });
  } catch {
    return NextResponse.json({ error: "Failed to load profile" }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const parsed = updateProfileSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid profile data" },
        { status: 400 }
      );
    }

    const { contacts, ...profileFields } = parsed.data;

    const { error: updateError } = await supabase
      .from("profiles")
      .update({
        full_name: profileFields.full_name,
        phone: profileFields.phone || null,
        preferred_language: profileFields.preferred_language,
        date_of_birth: profileFields.date_of_birth || null,
        allergies: profileFields.allergies || null,
        medical_notes: profileFields.medical_notes || null,
        updated_at: new Date().toISOString(),
      })
      .eq("id", user.id);

    if (updateError) {
      return NextResponse.json({ error: "Failed to update profile" }, { status: 500 });
    }

    await supabase.from("emergency_contacts").delete().eq("user_id", user.id);
    if (contacts.length > 0) {
      await supabase.from("emergency_contacts").insert(
        contacts.map((c) => ({
          user_id: user.id,
          contact_name: c.contact_name,
          phone: c.phone,
          relationship: c.relationship,
        }))
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Unexpected server error" }, { status: 500 });
  }
}
