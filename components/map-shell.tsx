"use client";

import dynamic from "next/dynamic";
import type { FeatureCollection, Geometry, GeoJsonProperties } from "geojson";
import type { MapZone, Spot } from "@/data/content";

const LeafletMap = dynamic(() => import("@/components/leaflet-map"), {
  ssr: false,
  loading: () => <div className="map-frame empty-state" style={{ display: "grid", placeItems: "center" }}>Memuat peta kawasan…</div>,
});

export default function MapShell({ spots, zones, routeData }: { spots: Spot[]; zones: MapZone[]; routeData: FeatureCollection<Geometry, GeoJsonProperties> }) {
  return <LeafletMap spots={spots} zones={zones} routeData={routeData} />;
}
