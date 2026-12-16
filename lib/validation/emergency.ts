import { z } from "zod";

export const createEmergencySchema = z.object({
  emergency_category: z.enum([
    "general_medical",
    "road_accident",
    "pregnancy_related",
    "child_health",
    "breathing_difficulty",
    "other",
  ]),
  patient_name: z.string().trim().min(2, "Patient name is required").max(120),
  contact_phone: z.string().trim().max(30).optional().nullable(),
  description: z.string().trim().min(10, "Please describe the situation (at least 10 characters)").max(2000),
  facility_id: z.string().uuid().optional().nullable(),
  latitude: z.number().min(-90).max(90).optional().nullable(),
  longitude: z.number().min(-180).max(180).optional().nullable(),
  notify_trusted_contacts: z.boolean().optional().default(false),
});

export const emergencyContactSchema = z.object({
  contact_name: z.string().trim().min(2).max(100),
  phone: z.string().trim().min(6).max(30),
  relationship: z.string().trim().min(2).max(60),
});

export const updateProfileSchema = z.object({
  full_name: z.string().trim().min(2).max(120),
  phone: z.string().trim().max(30).optional().nullable(),
  preferred_language: z.enum(["en", "rw", "fr"]),
  date_of_birth: z.string().optional().nullable(),
  allergies: z.string().trim().max(500).optional().nullable(),
  medical_notes: z.string().trim().max(1500).optional().nullable(),
  contacts: z.array(emergencyContactSchema).max(5).optional().default([]),
});
