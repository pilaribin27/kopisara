"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Circle, CircleMarker, GeoJSON, MapContainer, TileLayer, Tooltip, useMap } from "react-leaflet";
import type { Feature, FeatureCollection, GeoJsonProperties, Geometry } from "geojson";
import type { Layer } from "leaflet";
import type { MapZone, Spot } from "@/data/content";
import { IconDownload, IconExternal, IconLocate } from "@/components/icons";

type Selection = { kind: "spot"; spot: Spot } | { kind: "zone"; zone: MapZone };
type TrackFormat = "gpx" | "kml";

function escapeXml(value: string) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&apos;");
}

function coordinateText(coordinate: number[]) {
  const [longitude, latitude, elevation] = coordinate;
  return elevation === undefined ? `${longitude},${latitude}` : `${longitude},${latitude},${elevation}`;
}

function downloadTrack(routeData: FeatureCollection<Geometry, GeoJsonProperties>, format: TrackFormat) {
  const tracks = routeData.features.flatMap((feature) => {
    const name = String(feature.properties?.name ?? "Jalur Bukit Pasir Halang");
    const description = feature.properties?.slug === "curug-route" ? "Cabang Curug hasil digitasi perkiraan." : "Track utama dari rekaman jalur Bukit Pasir Halang.";
    if (feature.geometry.type === "LineString") return [{ name, description, segments: [feature.geometry.coordinates] }];
    if (feature.geometry.type === "MultiLineString") return [{ name, description, segments: feature.geometry.coordinates }];
    return [];
  });
  if (!tracks.length) return;

  const content = format === "gpx"
    ? `<?xml version="1.0" encoding="UTF-8"?><gpx version="1.1" creator="KOPISARA" xmlns="http://www.topografix.com/GPX/1/1"><metadata><name>Jalur Bukit Pasir Halang</name><desc>Track utama dan cabang Curug jika tersedia.</desc></metadata>${tracks.map((track) => `<trk><name>${escapeXml(track.name)}</name><desc>${escapeXml(track.description)}</desc>${track.segments.map((segment) => `<trkseg>${segment.map(([longitude, latitude, elevation]) => `<trkpt lat="${latitude}" lon="${longitude}">${elevation === undefined ? "" : `<ele>${elevation}</ele>`}</trkpt>`).join("")}</trkseg>`).join("")}</trk>`).join("")}</gpx>`
    : `<?xml version="1.0" encoding="UTF-8"?><kml xmlns="http://www.opengis.net/kml/2.2"><Document><name>Jalur Bukit Pasir Halang</name>${tracks.map((track) => `<Placemark><name>${escapeXml(track.name)}</name><description>${escapeXml(track.description)}</description>${track.segments.length === 1 ? `<LineString><tessellate>1</tessellate><coordinates>${track.segments[0].map(coordinateText).join(" ")}</coordinates></LineString>` : `<MultiGeometry>${track.segments.map((segment) => `<LineString><tessellate>1</tessellate><coordinates>${segment.map(coordinateText).join(" ")}</coordinates></LineString>`).join("")}</MultiGeometry>`}</Placemark>`).join("")}</Document></kml>`;

  const blob = new Blob([content], { type: format === "gpx" ? "application/gpx+xml;charset=utf-8" : "application/vnd.google-earth.kml+xml;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `jalur-bukit-pasir-halang.${format}`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function MapEffects({ spots, onSetLocate, onMessage }: { spots: Spot[]; onSetLocate: (action: () => void) => void; onMessage: (message: string) => void }) {
  const map = useMap();
  const fitted = useRef(false);
  const [myLocation, setMyLocation] = useState<{ latitude: number; longitude: number; accuracy: number } | null>(null);

  useEffect(() => {
    if (fitted.current || spots.length === 0) return;
    const points = spots.map((spot) => [spot.latitude, spot.longitude] as [number, number]);
    map.fitBounds(points, { padding: [48, 48], maxZoom: 15, animate: false });
    fitted.current = true;
  }, [map, spots]);

  useEffect(() => {
    onSetLocate(() => {
      onMessage("Meminta izin lokasi perangkat…");
      if (!navigator.geolocation) {
        onMessage("Perangkat ini tidak mendukung lokasi.");
        return;
      }
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setMyLocation({ latitude: position.coords.latitude, longitude: position.coords.longitude, accuracy: position.coords.accuracy });
          map.flyTo([position.coords.latitude, position.coords.longitude], 16, { duration: 0.7 });
          onMessage(`Lokasi GPS perangkat ditemukan (akurasi ±${Math.round(position.coords.accuracy)} m).`);
        },
        (error) => onMessage(error.code === error.PERMISSION_DENIED ? "Izin lokasi ditolak. Kamu tetap bisa memilih titik pada peta." : "Lokasi belum tersedia. Coba lagi di area dengan sinyal GPS lebih baik."),
        { enableHighAccuracy: true, timeout: 12000, maximumAge: 30000 },
      );
    });
  }, [map, onMessage, onSetLocate]);

  return myLocation ? <><Circle center={[myLocation.latitude, myLocation.longitude]} radius={myLocation.accuracy} pathOptions={{ color: "#1677ff", weight: 1, fillColor: "#1677ff", fillOpacity: 0.12 }} /><CircleMarker center={[myLocation.latitude, myLocation.longitude]} radius={8} pathOptions={{ color: "white", weight: 3, fillColor: "#1677ff", fillOpacity: 1 }}><Tooltip direction="top">Titik Anda di sini</Tooltip></CircleMarker></> : null;
}

export default function LeafletMap({ spots, zones, routeData }: { spots: Spot[]; zones: MapZone[]; routeData: FeatureCollection<Geometry, GeoJsonProperties> }) {
  const initialSpot = spots.find((spot) => spot.slug === "pilaribin27") ?? spots[0];
  const [selectedKey, setSelectedKey] = useState(initialSpot ? `spot:${initialSpot.slug}` : "");
  const [showMainRoute, setShowMainRoute] = useState(true);
  const [showCurugRoute, setShowCurugRoute] = useState(true);
  const [showZones, setShowZones] = useState(true);
  const [showSpots, setShowSpots] = useState(true);
  const [showTiles, setShowTiles] = useState(true);
  const [mobilePanelOpen, setMobilePanelOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [locateAction, setLocateAction] = useState<() => void>(() => {});
  const registerLocate = useCallback((action: () => void) => setLocateAction(() => action), []);

  const selected: Selection | null = selectedKey.startsWith("zone:")
    ? (() => { const zone = zones.find((item) => `zone:${item.slug}` === selectedKey); return zone ? { kind: "zone", zone } : null; })()
    : (() => { const spot = spots.find((item) => `spot:${item.slug}` === selectedKey); return spot ? { kind: "spot", spot } : null; })();

  const mainRouteData = useMemo(() => ({ ...routeData, features: routeData.features.filter((feature) => feature.geometry.type === "LineString" && feature.properties?.slug !== "curug-route") }), [routeData]);
  const curugRouteData = useMemo(() => ({ ...routeData, features: routeData.features.filter((feature) => feature.properties?.slug === "curug-route") }), [routeData]);
  const zoneData = useMemo(() => ({ ...routeData, features: routeData.features.filter((feature) => feature.geometry.type === "Polygon") }), [routeData]);
  const onEachZone = useCallback((feature: Feature<Geometry, GeoJsonProperties>, layer: Layer) => {
    const slug = String(feature.properties?.slug ?? "");
    layer.on("click", () => setSelectedKey(`zone:${slug}`));
  }, []);

  return (
    <div className={`map-layout${mobilePanelOpen ? " mobile-panel-open" : ""}`}>
      <div className="map-frame">
        <MapContainer center={[-7.3106, 107.998]} zoom={14} minZoom={11} maxZoom={19} scrollWheelZoom>
          {showTiles && <TileLayer attribution='Tiles &copy; Esri — Source: Esri, Maxar, Earthstar Geographics' url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}" maxZoom={19} />}
          {showMainRoute && <GeoJSON data={mainRouteData} style={{ color: "#ffe500", weight: 5, opacity: 0.98, lineCap: "round", lineJoin: "round" }} />}
          {showCurugRoute && <GeoJSON data={curugRouteData} style={{ color: "#ffe500", weight: 5, opacity: 1, lineCap: "round", lineJoin: "round" }} />}
          {showZones && <GeoJSON data={zoneData} style={(feature) => ({ color: feature?.properties?.category === "coffee" ? "#805c3c" : "#1aaf52", weight: 2, fillColor: feature?.properties?.category === "coffee" ? "#a97b4f" : "#33d466", fillOpacity: 0.48 })} onEachFeature={onEachZone} />}
          {showSpots && spots.map((spot) => <CircleMarker key={spot.slug} center={[spot.latitude, spot.longitude]} radius={spot.slug === "curug-cigadog" ? 9 : 7} pathOptions={{ color: "#fffefa", weight: 3, fillColor: spot.category === "camping" ? "#e6b800" : spot.category === "fasilitas" ? "#e93d48" : "#233d2c", fillOpacity: 1 }} eventHandlers={{ click: () => setSelectedKey(`spot:${spot.slug}`) }}>
            <Tooltip direction="top" offset={[0, -9]}>{spot.name}{spot.approximate ? " · perkiraan" : ""}</Tooltip>
          </CircleMarker>)}
          <MapEffects spots={spots} onMessage={setMessage} onSetLocate={registerLocate} />
        </MapContainer>
        <div className="map-controls" aria-label="Kontrol layer peta">
          <button className="map-control" type="button" onClick={locateAction}><IconLocate size={16} /> Posisi saya</button>
          <button className={`map-control${showMainRoute ? " active" : ""}`} type="button" aria-pressed={showMainRoute} onClick={() => setShowMainRoute((value) => !value)}>Jalur utama</button>
          <button className={`map-control${showCurugRoute ? " active" : ""}`} type="button" aria-pressed={showCurugRoute} onClick={() => setShowCurugRoute((value) => !value)}>Arah Curug</button>
          <button className={`map-control${showZones ? " active" : ""}`} type="button" aria-pressed={showZones} onClick={() => setShowZones((value) => !value)}>Kebun kopi & bambu</button>
          <button className={`map-control${showSpots ? " active" : ""}`} type="button" aria-pressed={showSpots} onClick={() => setShowSpots((value) => !value)}>Titik kawasan</button>
          <button className={`map-control${!showTiles ? " active" : ""}`} type="button" aria-pressed={!showTiles} onClick={() => setShowTiles((value) => !value)}>{showTiles ? "Peta statis · hemat data" : "Aktifkan citra satelit"}</button>
        </div>
        {!showTiles && <span className="static-label">Peta statis · jalur, titik, dan zonasi tetap terlihat</span>}
      </div>
      <button className="mobile-panel-toggle" type="button" aria-controls="map-information-panel" aria-expanded={mobilePanelOpen} onClick={() => setMobilePanelOpen((open) => !open)}>
        {mobilePanelOpen ? "Tutup informasi" : "Info peta & detail"}
      </button>
      <aside className={`map-panel${mobilePanelOpen ? " mobile-open" : ""}`} id="map-information-panel">
        <button className="mobile-panel-close" type="button" aria-label="Tutup informasi peta" onClick={() => setMobilePanelOpen(false)}>Tutup ×</button>
        <h1>Peta kawasan</h1>
        <p className="intro">Bukit Pasir Halang, Cigalontang. Pilih titik atau area untuk melihat foto dan keterangan.</p>
        <h2 className="sub">Legenda</h2>
        <div className="map-legend"><span className="legend-row"><i className="legend-line main" /> Jalur trekking utama</span><span className="legend-row"><i className="legend-line curug" /> Jalur perkiraan ke Curug</span><span className="legend-row"><i className="legend-patch coffee" /> 2 area Kebun Kopi (perkiraan)</span><span className="legend-row"><i className="legend-patch bamboo" /> 2 area Bambu dan Rotan (perkiraan)</span></div>
        <h2 className="sub">Titik kawasan</h2>
        <div className="spot-list">{spots.map((spot) => <button key={spot.slug} className={`spot-button${selectedKey === `spot:${spot.slug}` ? " selected" : ""}`} type="button" aria-pressed={selectedKey === `spot:${spot.slug}`} onClick={() => setSelectedKey(`spot:${spot.slug}`)}><span className="spot-dot" /><span><strong>{spot.name}</strong><small>{spot.category === "camping" ? "Area camping" : spot.category === "fasilitas" ? "Fasilitas / titik kumpul" : spot.approximate ? "Titik perkiraan" : "Titik wisata"}</small></span></button>)}</div>
        <section className="track-downloads" aria-label="Unduh track kawasan">
          <strong>Unduh track untuk navigasi</strong>
          <div><button className="button secondary small" type="button" onClick={() => downloadTrack(routeData, "gpx")}><IconDownload size={16} /> GPX</button><button className="button secondary small" type="button" onClick={() => downloadTrack(routeData, "kml")}><IconDownload size={16} /> KML</button></div>
          <small>Track utama dan cabang Curug ikut diunduh terpisah. Cabang Curug masih perkiraan.</small>
        </section>
        {selected?.kind === "spot" && <section className="map-detail" aria-live="polite">
          <h2>{selected.spot.name}</h2>
          {selected.spot.imageUrl && <Image className="map-detail-image" src={selected.spot.imageUrl} alt={`Foto ${selected.spot.name}`} width={640} height={420} />}
          {selected.spot.logoUrl && <Image className="spot-logo" src={selected.spot.logoUrl} alt="Logo pilaribin27" width={96} height={96} />}
          <p>{selected.spot.shortDescription}</p>
          <p><strong>Catatan:</strong> {selected.spot.safetyNote}</p>
          {selected.spot.approximate && <p className="map-approx-note">Posisi titik ini perkiraan dari screenshot, bukan koordinat survei.</p>}
          {selected.spot.gmapsLink && <a className="button small" href={selected.spot.gmapsLink} target="_blank" rel="noreferrer">Arah Google Maps <IconExternal size={16} /></a>}
        </section>}
        {selected?.kind === "zone" && <section className="map-detail" aria-live="polite"><h2>{selected.zone.name}</h2><Image className="map-detail-image" src={selected.zone.imageUrl} alt={`Foto ${selected.zone.name}`} width={640} height={420} /><p>{selected.zone.description}</p><p className="map-approx-note">Batas area adalah perkiraan dari screenshot peta.</p></section>}
        <p className="map-message" aria-live="polite">{message}</p>
        <p className="map-data-note">Citra satelit memerlukan internet. Titik dan geometri berlabel perkiraan perlu diverifikasi di lapangan.</p>
      </aside>
    </div>
  );
}
