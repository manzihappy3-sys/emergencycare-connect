"use client";

import React, { useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import {
  Search,
  MapPin,
  Phone,
  ExternalLink,
  Hospital,
  AlertTriangle,
  Navigation,
  Loader2,
} from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { useAppContext } from "@/components/providers/AppProviders";
import { DEMO_FACILITIES } from "@/lib/demo-data";
import type { HealthcareFacility } from "@/types/database";
import { cn } from "@/lib/utils";

const HospitalMap = dynamic(
  () => import("@/components/hospitals/HospitalMap").then((m) => m.HospitalMap),
  {
    ssr: false,
    loading: () => (
      <div className="h-[420px] w-full rounded-xl bg-surface-light dark:bg-navy-900 flex items-center justify-center text-sm text-ink-muted">
        <Loader2 className="h-5 w-5 animate-spin text-medical mr-2" />
        Loading interactive map...
      </div>
    ),
  }
);

function distanceKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export default function HospitalsPage() {
  const { language, t } = useAppContext();
  const isRw = language === "rw";

  const [facilities, setFacilities] = useState<HealthcareFacility[]>(DEMO_FACILITIES);
  const [source, setSource] = useState<"demo" | "supabase">("demo");
  const [query, setQuery] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [locLoading, setLocLoading] = useState(false);
  const [locError, setLocError] = useState<string | null>(null);
  const [selected, setSelected] = useState<HealthcareFacility | null>(null);

  useEffect(() => {
    fetch("/api/facilities")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.facilities?.length) {
          setFacilities(data.facilities);
          setSource(data.source ?? "demo");
        }
      });
  }, []);

  const detectLocation = () => {
    setLocError(null);
    if (!navigator.geolocation) {
      setLocError(isRw ? "Browser yawe ntiyemera GPS." : "Geolocation is not supported.");
      return;
    }
    setLocLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserLocation({
          lat: Number(pos.coords.latitude.toFixed(6)),
          lng: Number(pos.coords.longitude.toFixed(6)),
        });
        setLocLoading(false);
      },
      () => {
        setLocError(
          isRw
            ? "Ntitwabashije kubona aho uherereye. Ushobora gukomeza gushakisha ku izina cyangwa akarere."
            : "Location permission denied. You can still search facilities by name or district."
        );
        setLocLoading(false);
      }
    );
  };

  const filtered = useMemo(() => {
    const list = facilities.filter((f) => {
      const matchesName = f.facility_name.toLowerCase().includes(query.toLowerCase());
      const matchesLoc =
        !locationFilter.trim() ||
        f.district.toLowerCase().includes(locationFilter.toLowerCase()) ||
        f.province.toLowerCase().includes(locationFilter.toLowerCase()) ||
        f.address.toLowerCase().includes(locationFilter.toLowerCase());
      return matchesName && matchesLoc;
    });

    if (userLocation) {
      return [...list].sort(
        (a, b) =>
          distanceKm(userLocation.lat, userLocation.lng, a.latitude, a.longitude) -
          distanceKm(userLocation.lat, userLocation.lng, b.latitude, b.longitude)
      );
    }
    return list;
  }, [facilities, query, locationFilter, userLocation]);

  return (
    <AppShell
      title={t.nav.hospitals}
      subtitle={
        isRw
          ? "Shakisha ibitaro n'ibigo nderabuzima biri hafi ku ikarita ya OpenStreetMap."
          : "Search participating hospitals and health centres on OpenStreetMap."
      }
    >
      <div className="space-y-6">
        {source === "demo" && (
          <div className="rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 p-4 flex items-start gap-3 text-xs sm:text-sm text-amber-900 dark:text-amber-200">
            <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
            <p>
              <strong>{isRw ? "Amakuru y'Igerageza:" : "Demonstration Data:"}</strong>{" "}
              {isRw
                ? "Amavuriro agaragazwa ni ay'igerageza. Aderesi na nimero za telefoni nyakuri byemezwa gusa n'umuyobozi ubifitiye uburenganzira."
                : "Facilities shown are sample development records until verified by an authorized administrator."}
            </p>
          </div>
        )}

        <div className="card-surface p-4 grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
          <div className="relative md:col-span-5">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-muted" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={isRw ? "Shaka izina ry'ivuriro..." : "Search by facility name..."}
              className="w-full rounded-xl border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-900 pl-10 pr-4 py-2.5 text-sm focus:border-medical focus:outline-none"
            />
          </div>
          <div className="relative md:col-span-4">
            <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-muted" />
            <input
              type="text"
              value={locationFilter}
              onChange={(e) => setLocationFilter(e.target.value)}
              placeholder={isRw ? "Akarere cyangwa intara (urugero: Gasabo)..." : "District or province..."}
              className="w-full rounded-xl border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-900 pl-10 pr-4 py-2.5 text-sm focus:border-medical focus:outline-none"
            />
          </div>
          <button
            type="button"
            onClick={detectLocation}
            disabled={locLoading}
            className="md:col-span-3 inline-flex items-center justify-center gap-2 rounded-xl bg-medical px-4 py-2.5 text-sm font-semibold text-white hover:bg-medical-hover transition-colors disabled:opacity-60"
          >
            {locLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Navigation className="h-4 w-4" />}
            <span>{isRw ? "Shaka Ibiri Hafi" : "Use My Location"}</span>
          </button>
        </div>

        {locError && <p className="text-xs text-amber-600 dark:text-amber-300">{locError}</p>}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 space-y-4 max-h-[500px] overflow-y-auto pr-1">
            {filtered.length === 0 ? (
              <div className="card-surface p-6 text-center text-sm text-ink-muted dark:text-slate-400">
                {isRw ? "Nta vuriro ryabonetse." : "No matching facilities found."}
              </div>
            ) : (
              filtered.map((fac) => {
                const dist = userLocation
                  ? distanceKm(userLocation.lat, userLocation.lng, fac.latitude, fac.longitude)
                  : null;
                const isSelected = selected?.id === fac.id;

                return (
                  <div
                    key={fac.id}
                    onClick={() => setSelected(fac)}
                    className={cn(
                      "card-surface p-5 space-y-3 cursor-pointer transition-all",
                      isSelected && "ring-2 ring-medical"
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full bg-medical-light dark:bg-emerald-900/40 px-2.5 py-0.5 text-xs font-semibold text-medical">
                        <Hospital className="h-3 w-3" />
                        {fac.facility_type}
                      </span>
                      {dist !== null ? (
                        <span className="font-mono text-xs font-bold text-navy-900 dark:text-white">
                          ~{dist.toFixed(1)} km
                        </span>
                      ) : (
                        <span className="text-[11px] font-semibold text-amber-700 dark:text-amber-300">
                          {fac.verified ? "Verified" : "Sample Record"}
                        </span>
                      )}
                    </div>
                    <h3 className="text-base font-bold text-navy-900 dark:text-white">{fac.facility_name}</h3>
                    <p className="text-xs text-ink-muted dark:text-slate-300">
                      {fac.address} &bull; {fac.district}, {fac.province}
                    </p>
                    <p className="inline-flex items-center gap-1.5 text-xs font-mono text-ink dark:text-slate-200">
                      <Phone className="h-3.5 w-3.5 text-medical" />
                      {fac.phone}
                    </p>
                    <div className="pt-2 flex items-center justify-between border-t border-slate-100 dark:border-navy-700">
                      <a
                        href={`https://www.openstreetmap.org/directions?to=${fac.latitude},${fac.longitude}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-medical hover:underline"
                      >
                        <span>{isRw ? "Icyerekezo (OpenStreetMap)" : "Directions"}</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          <div className="lg:col-span-7 card-surface p-4 space-y-3">
            <div className="flex items-center justify-between px-1">
              <h3 className="text-sm font-bold text-navy-900 dark:text-white">
                {isRw ? "Ikarita ya OpenStreetMap" : "Interactive OpenStreetMap"}
              </h3>
              <span className="text-xs text-ink-muted dark:text-slate-400">
                {filtered.length} {isRw ? "amavuriro" : "facilities"}
              </span>
            </div>
            <HospitalMap
              facilities={filtered}
              userLocation={userLocation}
              selectedFacility={selected}
            />
          </div>
        </div>
      </div>
    </AppShell>
  );
}
