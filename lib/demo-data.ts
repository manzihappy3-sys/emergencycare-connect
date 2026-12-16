import type { HealthcareFacility, EmergencyRequest } from "@/types/database";

/**
 * Clearly marked demonstration/sample data for Phase 1 UI development.
 * Phone numbers and operational availability are synthetic placeholders
 * and must be replaced with administrator-verified facility records in production.
 */
export const DEMO_FACILITIES: HealthcareFacility[] = [
  {
    id: "demo-fac-1",
    facility_name: "Kigali Central Referral Hospital (Demo)",
    facility_type: "Referral Hospital",
    address: "KN 4 Ave, Nyarugenge (Sample Address)",
    district: "Nyarugenge",
    province: "Kigali City",
    phone: "+250 788 000 101 (Demo)",
    latitude: -1.9536,
    longitude: 30.0605,
    verified: false,
    services: ["Emergency Triage", "Trauma Care", "Maternity"],
    is_demo: true,
    created_at: "2026-01-01T00:00:00Z",
  },
  {
    id: "demo-fac-2",
    facility_name: "Gasabo District Medical Centre (Demo)",
    facility_type: "District Hospital",
    address: "KG 17 Ave, Gasabo (Sample Address)",
    district: "Gasabo",
    province: "Kigali City",
    phone: "+250 788 000 102 (Demo)",
    latitude: -1.9351,
    longitude: 30.0928,
    verified: false,
    services: ["General Emergency", "Pediatrics", "Outpatient"],
    is_demo: true,
    created_at: "2026-01-01T00:00:00Z",
  },
  {
    id: "demo-fac-3",
    facility_name: "Kicukiro Community Health Centre (Demo)",
    facility_type: "Health Centre",
    address: "KK 15 Rd, Kicukiro (Sample Address)",
    district: "Kicukiro",
    province: "Kigali City",
    phone: "+250 788 000 103 (Demo)",
    latitude: -1.9882,
    longitude: 30.1045,
    verified: false,
    services: ["Primary Care", "First Aid", "Maternal Support"],
    is_demo: true,
    created_at: "2026-01-01T00:00:00Z",
  },
];

export const DEMO_REQUESTS: EmergencyRequest[] = [
  {
    id: "demo-req-1",
    reference_number: "ECC-20261216-DEMO1",
    patient_id: "demo-user-1",
    patient_name: "Sample Patient A (Demo)",
    contact_phone: "+250 788 000 900",
    facility_id: "demo-fac-1",
    emergency_category: "breathing_difficulty",
    description: "Demonstration record: sudden shortness of breath reported.",
    latitude: -1.9441,
    longitude: 30.0619,
    status: "under_review",
    notify_trusted_contacts: true,
    created_at: "2026-12-16T07:45:00Z",
    updated_at: "2026-12-16T07:50:00Z",
  },
  {
    id: "demo-req-2",
    reference_number: "ECC-20261216-DEMO2",
    patient_id: "demo-user-2",
    patient_name: "Sample Patient B (Demo)",
    contact_phone: "+250 788 000 901",
    facility_id: "demo-fac-2",
    emergency_category: "road_accident",
    description: "Demonstration record: minor road traffic injury requiring assessment.",
    latitude: -1.9392,
    longitude: 30.0881,
    status: "submitted",
    notify_trusted_contacts: false,
    created_at: "2026-12-16T08:15:00Z",
    updated_at: "2026-12-16T08:15:00Z",
  },
];
