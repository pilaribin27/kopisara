import { readFile, writeFile } from "node:fs/promises";

const geoJson = JSON.parse(await readFile(new URL("../assets/map.geojson", import.meta.url), "utf8"));

if (geoJson.type !== "FeatureCollection" || !Array.isArray(geoJson.features)) {
  throw new Error("assets/map.geojson harus berupa GeoJSON FeatureCollection.");
}

for (const feature of geoJson.features) {
  if (feature.geometry?.type !== "LineString" && feature.geometry?.type !== "MultiLineString") continue;
  feature.properties ??= {};
  feature.properties.stroke = "#ffe500";
  feature.properties["stroke-width"] = 5;
  feature.properties["stroke-opacity"] = 1;
}

await writeFile(new URL("../data/map.json", import.meta.url), `${JSON.stringify(geoJson, null, 2)}\n`);
