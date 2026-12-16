import type { SupabaseClient } from "@supabase/supabase-js";

export interface NotificationPayload {
  userId: string;
  emergencyRequestId?: string | null;
  title: string;
  message: string;
}

export interface DeliveryResult {
  channel: "in_app" | "email" | "sms";
  delivered: boolean;
  status: "delivered" | "not_configured" | "failed";
}

export async function sendInAppNotification(
  supabase: SupabaseClient,
  payload: NotificationPayload
): Promise<DeliveryResult> {
  const { error } = await supabase.from("notifications").insert({
    user_id: payload.userId,
    emergency_request_id: payload.emergencyRequestId ?? null,
    title: payload.title,
    message: payload.message,
    read_status: false,
  });

  if (error) {
    return { channel: "in_app", delivered: false, status: "failed" };
  }

  return { channel: "in_app", delivered: true, status: "delivered" };
}
