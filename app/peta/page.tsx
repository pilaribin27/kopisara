import type { Metadata } from "next";
import type { FeatureCollection, Geometry, GeoJsonProperties } from "geojson";
import mapData from "@/data/map.json";
import MapShell from "@/components/map-shell";
import { localSpots, localZones } from "@/data/content";

export const metadata: Metadata = { title: "Peta Bukit Pasir Halang" };

export default function MapPage() {
  return <main className="map-page"><div className="map-topbar"><div><span className="eyebrow">Bukit Pasir Halang · Cigalontang</span><h1>Peta kawasan</h1><p>Pilih titik atau area untuk melihat foto dan keterangan.</p></div><span className="tag">Sebagian geometri berlabel perkiraan</span></div><MapShell spots={localSpots} zones={localZones} routeData={mapData as FeatureCollection<Geometry, GeoJsonProperties>} /></main>;
}
