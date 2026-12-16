# EmergencyCare Connect

**Slogan:** Every Second Matters. Every Life Counts.  
**Developer:** Manzi

EmergencyCare Connect is a healthcare emergency-response coordination web application built with Next.js (App Router), TypeScript, Tailwind CSS, Lucide React, Framer Motion, Supabase PostgreSQL, and Leaflet / OpenStreetMap.

> **Safety Notice:** EmergencyCare Connect does not replace qualified healthcare professionals or official emergency services, and never claims to dispatch an ambulance unless confirmed by an authorized service. In Rwanda, call **112** or **912** for life-threatening emergencies.

## Quick Start in VS Code

1. Unzip `emergencycare-connect-phase1.zip` and open the `emergencycare-connect` folder in **Visual Studio Code**.
2. Open the VS Code integrated terminal (`Ctrl+\``) and install dependencies:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Environment Variables

Obtain your credentials from your **Supabase** project (`Project Settings -> API`) and your **AI provider** (e.g., Google AI Studio for Gemini):

- `NEXT_PUBLIC_SUPABASE_URL` — Your Supabase project URL.
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — Your Supabase anon/publishable key.
- `SUPABASE_SERVICE_ROLE_KEY` — Server-only service role key (never expose in client code).
- `AI_API_KEY` — Server-only AI API key (never prefix with `NEXT_PUBLIC_`).
- `NEXT_PUBLIC_APP_URL` — `http://localhost:3000` locally, or your Vercel production URL.

## Database Setup (Phase 2)

1. Create a new project at [supabase.com](https://supabase.com).
2. Open the **SQL Editor** and run `supabase/migrations/001_initial_schema.sql`.

## Vercel Deployment

1. Push the repository to GitHub (ensure `.env.local` is not committed).
2. Import the repository in [vercel.com](https://vercel.com).
3. Add all environment variables from `.env.example` in Vercel Project Settings.
4. Deploy.
