export type UserRole =
  | "patient"
  | "caregiver"
  | "healthcare_professional"
  | "facility_admin"
  | "admin";

export type PreferredLanguage = "en" | "rw" | "fr";

export type EmergencyCategory =
  | "general_medical"
  | "road_accident"
  | "pregnancy_related"
  | "child_health"
  | "breathing_difficulty"
  | "other";

export type RequestStatus =
  | "submitted"
  | "received_by_facility"
  | "under_review"
  | "accepted_by_facility"
  | "referred"
  | "closed";

export interface Profile {
  id: string;
  full_name: string;
  email: string;
  phone: string | null;
  role: UserRole;
  requested_role?: UserRole | null;
  role_approved?: boolean;
  facility_id?: string | null;
  preferred_language: PreferredLanguage;
  date_of_birth?: string | null;
  allergies?: string | null;
  medical_notes?: string | null;
  created_at: string;
  updated_at: string;
}

export interface HealthcareFacility {
  id: string;
  facility_name: string;
  facility_type: "Referral Hospital" | "District Hospital" | "Health Centre" | "Clinic";
  address: string;
  district: string;
  province: string;
  phone: string;
  latitude: number;
  longitude: number;
  verified: boolean;
  services?: string[];
  is_demo?: boolean;
  created_at: string;
}

export interface EmergencyRequest {
  id: string;
  reference_number: string;
  patient_id: string;
  patient_name?: string;
  contact_phone?: string | null;
  facility_id: string | null;
  emergency_category: EmergencyCategory;
  description: string;
  latitude: number | null;
  longitude: number | null;
  status: RequestStatus;
  notify_trusted_contacts?: boolean;
  created_at: string;
  updated_at: string;
}

export interface EmergencyContact {
  id: string;
  user_id: string;
  contact_name: string;
  phone: string;
  relationship: string;
  created_at: string;
}

export interface NotificationItem {
  id: string;
  user_id: string;
  emergency_request_id: string | null;
  title: string;
  message: string;
  read_status: boolean;
  created_at: string;
}

export interface EmergencyUpdate {
  id: string;
  emergency_request_id: string;
  updated_by: string;
  previous_status: RequestStatus;
  new_status: RequestStatus;
  notes: string | null;
  created_at: string;
}

export interface AIConversation {
  id: string;
  user_id: string;
  conversation_title: string;
  created_at: string;
}

export interface AIMessage {
  id: string;
  conversation_id: string;
  sender: "user" | "assistant";
  message: string;
  created_at: string;
}
