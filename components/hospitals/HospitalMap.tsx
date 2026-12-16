"use client";

import React, { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { HealthcareFacility } from "@/types/database";

const facilityIcon = L.divIcon({
  className: "ecc-facility-pin",
  html: `<div style="width:28px;height:28px;border-radius:9999px;background:#E53945;border:3px solid #FFFFFF;box-shadow:0 3px 10px rgba(0,0,0,0.35);display:flex;align-items:center;justify-content:center;color:#fff;font-weight:800;font-size:14px;">+</div>`,
  iconSize: [28, 28],
  iconAnchor: [14, 14],
});

const userIcon = L.divIcon({
  className: "ecc-user-pin",
  html: `<div style="width:20px;height:20px;border-radius:9999px;background:#16A36A;border:3px solid #FFFFFF;box-shadow:0 0 0 6px rgba(22,163,106,0.28);"></div>`,
  iconSize: [20, 20],
  iconAnchor: [10, 10],
});

function RecenterMap({ center }: { center: [number, number] }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, 13, { animate: true });
  }, [center, map]);
  return null;
}

interface HospitalMapProps {
  facilities: HealthcareFacility[];
  userLocation: { lat: number; lng: number } | null;
  selectedFacility: HealthcareFacility | null;
}

export function HospitalMap({
  facilities,
  userLocation,
  selectedFacility,
}: HospitalMapProps) {
  const defaultCenter: [number, number] = [-1.9536, 30.0605];
  const center: [number, number] = selectedFacility
    ? [selectedFacility.latitude, selectedFacility.longitude]
    : userLocation
    ? [userLocation.lat, userLocation.lng]
    : facilities[0]
    ? [facilities[0].latitude, facilities[0].longitude]
    : defaultCenter;

  return (
    <MapContainer
      center={center}
      zoom={13}
      scrollWheelZoom={true}
      className="h-[420px] w-full rounded-xl z-10"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <RecenterMap center={center} />

      {userLocation && (
        <Marker position={[userLocation.lat, userLocation.lng]} icon={userIcon}>
          <Popup>
            <div className="text-xs font-semibold text-navy-900">
              Aho uherereye (Your Location)
            </div>
          </Popup>
        </Marker>
      )}

      {facilities.map((fac) => (
        <Marker
          key={fac.id}
          position={[fac.latitude, fac.longitude]}
          icon={facilityIcon}
        >
          <Popup>
            <div className="space-y-1 min-w-[180px]">
              <p className="text-xs font-bold text-navy-900">{fac.facility_name}</p>
              <p className="text-[11px] text-slate-600">{fac.facility_type}</p>
              <p className="text-[11px] text-slate-600">{fac.address}</p>
              <p className="text-[11px] font-mono text-slate-800">{fac.phone}</p>
              <a
                href={`https://www.openstreetmap.org/directions?to=${fac.latitude},${fac.longitude}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-[11px] font-semibold text-emerald-700 underline pt-1"
              >
                OpenStreetMap Directions
              </a>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
