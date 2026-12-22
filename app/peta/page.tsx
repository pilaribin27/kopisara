import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import type { FeatureCollection, Geometry, GeoJsonProperties } from "geojson";
import MapShell from "@/components/map-shell";
import { localSpots, localZones } from "@/data/content";

export const metadata: Metadata = { title: "Peta Bukit Pasir Halang" };

async function loadMapData() {
  "use cache";
  cacheLife("max");
  return JSON.parse(await readFile(resolve(process.cwd(), "assets/map.geojson"), "utf8")) as FeatureCollection<Geometry, GeoJsonProperties>;
}

export default async function MapPage() {
  const mapData = await loadMapData();
  return (
    <main className="map-page">
      <MapShell spots={localSpots} zones={localZones} routeData={mapData} />
    </main>
  );
}
