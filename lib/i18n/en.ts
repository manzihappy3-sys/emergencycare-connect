export const en = {
  brand: {
    name: "EmergencyCare Connect",
    slogan: "Every Second Matters. Every Life Counts.",
    disclaimer:
      "EmergencyCare Connect does not replace qualified healthcare professionals or official emergency services, and never claims to dispatch an ambulance unless confirmed by an authorized service.",
  },
  nav: {
    home: "Home",
    hospitals: "Find Hospitals",
    assistant: "AI Assistant",
    emergency: "Emergency Request",
    dashboard: "Dashboard",
    profile: "Emergency Profile",
    healthcare: "Healthcare Portal",
    admin: "Admin Portal",
    login: "Sign In",
    register: "Get Started",
    logout: "Sign Out",
  },
  hero: {
    badge: "Healthcare Emergency Coordination Platform",
    title: "Faster Clarity & Coordination When Every Second Matters",
    problem:
      "During medical emergencies, patients and caregivers often face critical delays—unsure which facility is nearest, what warning signs require urgent action, or how to share essential patient details quickly.",
    solution:
      "EmergencyCare Connect bridges the gap between patients, caregivers, and participating healthcare facilities with AI-guided safety information, interactive facility discovery, and structured emergency request sharing.",
    ctaPrimary: "Get Started",
    ctaHospitals: "Find Hospitals",
    ctaAssistant: "Explore AI Assistant",
    ctaEmergency: "Submit Emergency Request",
    officialCallout: "Life-threatening emergency? Call official emergency services (112 / 912 in Rwanda) immediately.",
  },
  features: {
    title: "Built for Urgent Clarity & Trusted Coordination",
    subtitle: "Six core capabilities designed to reduce communication barriers without replacing medical professionals.",
    items: [
      {
        title: "Structured Emergency Requests",
        description:
          "Capture emergency category, description, optional contact details, and GPS coordinates with a trackable reference number.",
      },
      {
        title: "AI Emergency Safety Assistant",
        description:
          "Multilingual guidance in English, Kinyarwanda, and French explaining warning signs and safe general first-aid education.",
      },
      {
        title: "Interactive Hospital Finder",
        description:
          "Locate nearby participating hospitals and health centres on an interactive OpenStreetMap with directions and verified details.",
      },
      {
        title: "Protected Emergency Profile",
        description:
          "Store allergies, key medical notes, and trusted emergency contacts under strict role-based access controls.",
      },
      {
        title: "Facility Response Portal",
        description:
          "Authorized healthcare staff review incoming facility requests and update real-time status from Submitted to Accepted or Referred.",
      },
      {
        title: "Auditability & Privacy First",
        description:
          "Built with Supabase Row Level Security, server-side authorization, and clear separation between app requests and official dispatch.",
      },
    ],
  },
  howItWorks: {
    title: "How EmergencyCare Connect Works",
    subtitle: "A transparent workflow from urgent guidance to facility coordination.",
    steps: [
      {
        step: "01",
        title: "Assess & Get Immediate Guidance",
        description:
          "Use the AI Emergency Assistant for safe first-aid education, or call official emergency numbers immediately if life-threatening.",
      },
      {
        step: "02",
        title: "Share Essential Details & Location",
        description:
          "Submit a structured emergency request with category, patient details, and optional browser geolocation.",
      },
      {
        step: "03",
        title: "Connect with Participating Facilities",
        description:
          "Identify nearby hospitals or health centres on the map and route your request to participating care teams.",
      },
      {
        step: "04",
        title: "Track Confirmed Status Updates",
        description:
          "Follow transparent status changes—only authorized healthcare staff can confirm receipt, review, acceptance, or referral.",
      },
    ],
  },
  facilitiesPreview: {
    badge: "Demonstration Data",
    title: "Participating Healthcare Facilities",
    subtitle:
      "Sample facility records shown for demonstration. Real facility addresses, phone numbers, and services require verification by an authorized administrator.",
    viewAll: "Open Interactive Hospital Finder",
  },
  about: {
    title: "About the Project",
    description:
      "EmergencyCare Connect is a healthcare technology innovation project developed by Manzi to demonstrate how AI, digital communication, geolocation, and role-based coordination can reduce information barriers in emergency care.",
    note: "Built on Next.js, TypeScript, Tailwind CSS, Supabase PostgreSQL, and OpenStreetMap—deployable on Vercel.",
  },
  footer: {
    rights: "EmergencyCare Connect. Developed by Manzi.",
    quickLinks: "Platform",
    portals: "Portals",
    safety: "Safety & Transparency",
  },
};

export type TranslationDictionary = typeof en;
