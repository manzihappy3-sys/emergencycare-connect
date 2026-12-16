import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { DEMO_FACILITIES } from "@/lib/demo-data";

export async function GET() {
  try {
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
      return NextResponse.json({ facilities: DEMO_FACILITIES, source: "demo" });
    }

    const supabase = createClient();
    const { data, error } = await supabase
      .from("healthcare_facilities")
      .select("*")
      .order("facility_name");

    if (error || !data || data.length === 0) {
      return NextResponse.json({ facilities: DEMO_FACILITIES, source: "demo" });
    }

    return NextResponse.json({ facilities: data, source: "supabase" });
  } catch {
    return NextResponse.json({ facilities: DEMO_FACILITIES, source: "demo" });
  }
}
