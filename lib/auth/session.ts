import { createClient } from "@/lib/supabase/server";
import type { Profile, UserRole } from "@/types/database";

export async function getCurrentProfile(): Promise<Profile | null> {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    return null;
  }

  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  return (profile as Profile) ?? null;
}

export async function hasAuthorizedRole(allowedRoles: UserRole[]): Promise<{
  authorized: boolean;
  profile: Profile | null;
}> {
  const profile = await getCurrentProfile();
  if (!profile) {
    return { authorized: false, profile: null };
  }

  const isPrivileged =
    profile.role === "healthcare_professional" ||
    profile.role === "facility_admin" ||
    profile.role === "admin";

  const roleMatches = allowedRoles.includes(profile.role);
  const approved = isPrivileged ? Boolean(profile.role_approved) : true;

  return {
    authorized: roleMatches && approved,
    profile,
  };
}
