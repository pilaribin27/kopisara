import type { Metadata } from "next";
import type { FeatureCollection, Geometry, GeoJsonProperties } from "geojson";
import mapData from "@/data/map.json";
import MapShell from "@/components/map-shell";
import { localSpots, localZones } from "@/data/content";

export const metadata: Metadata = { title: "Peta Bukit Pasir Halang" };

export default function MapPage() {
  return (
    <main className="map-page">
      <MapShell spots={localSpots} zones={localZones} routeData={mapData as FeatureCollection<Geometry, GeoJsonProperties>} />
    </main>
  );
}
