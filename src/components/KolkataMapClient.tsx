"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import * as maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { Check, Clock, Download, Layers, Route } from "lucide-react";
import { EATERIES, EVENTS, PLACES, TRAILS, type Trail } from "@/data/kolkata";

type LayerKey = "heritage" | "food" | "hidden" | "events";

const LAYER_META: { key: LayerKey; label: string; color: string }[] = [
  { key: "heritage", label: "Explore & Heritage", color: "#B84A2D" },
  { key: "food", label: "Food Spots", color: "#D9911E" },
  { key: "hidden", label: "Hidden Gems", color: "#2F5A54" },
  { key: "events", label: "What's On", color: "#5C4766" },
];

export function KolkataMapClient({
  initialTrailSlug = "",
  initialFocusSlug = "",
}: {
  initialTrailSlug?: string;
  initialFocusSlug?: string;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const markersRef = useRef<maplibregl.Marker[]>([]);

  const [layers, setLayers] = useState<Record<LayerKey, boolean>>({
    heritage: true,
    food: true,
    hidden: true,
    events: false,
  });
  const [activeTrailSlug, setActiveTrailSlug] = useState(
    initialTrailSlug || TRAILS[0].slug
  );
  const [savedTrails, setSavedTrails] = useState<string[]>([]);
  const [mapReady, setMapReady] = useState(false);

  const activeTrail: Trail | undefined = useMemo(
    () => TRAILS.find((t) => t.slug === activeTrailSlug),
    [activeTrailSlug]
  );

  // Load saved offline trails from localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem("kolkata_offline_trails");
      if (raw) {
        const parsed = JSON.parse(raw) as Trail[];
        setSavedTrails(parsed.map((t) => t.slug));
      }
    } catch {
      // ignore storage issues
    }
  }, []);

  // Init MapLibre GL JS with OpenFreeMap (100% free, zero API key)
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const focusPlace = PLACES.find((p) => p.slug === initialFocusSlug);
    const initialCenter: [number, number] = focusPlace
      ? [focusPlace.lng, focusPlace.lat]
      : [88.356, 22.567];

    const map = new maplibregl.Map({
      container: containerRef.current,
      style: "https://tiles.openfreemap.org/styles/positron",
      center: initialCenter,
      zoom: focusPlace ? 14.5 : 12.2,
    });

    map.addControl(new maplibregl.NavigationControl({ showCompass: false }), "top-right");

    map.on("load", () => {
      setMapReady(true);
    });

    mapRef.current = map;

    return () => {
      markersRef.current.forEach((m) => m.remove());
      markersRef.current = [];
      map.remove();
      mapRef.current = null;
    };
  }, [initialFocusSlug]);

  // Sync markers + active trail polyline
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady) return;

    // Clear existing markers
    markersRef.current.forEach((m) => m.remove());
    markersRef.current = [];

    const addMarker = (
      lng: number,
      lat: number,
      color: string,
      title: string,
      subtitle: string,
      label?: string
    ) => {
      const el = document.createElement("div");
      el.style.width = label ? "26px" : "14px";
      el.style.height = label ? "26px" : "14px";
      el.style.borderRadius = "9999px";
      el.style.backgroundColor = color;
      el.style.border = "2.5px solid #fffdf9";
      el.style.boxShadow = "0 2px 8px rgba(24,22,20,0.35)";
      el.style.cursor = "pointer";
      if (label) {
        el.style.color = "#fffdf9";
        el.style.fontSize = "11px";
        el.style.fontWeight = "700";
        el.style.display = "flex";
        el.style.alignItems = "center";
        el.style.justifyContent = "center";
        el.textContent = label;
      }

      const popup = new maplibregl.Popup({ offset: 16 }).setHTML(
        `<div style="max-width:210px">
          <div style="font-weight:700;font-size:13px;color:#181614;margin-bottom:2px">${title}</div>
          <div style="font-size:11px;color:#5c544b;line-height:1.4">${subtitle}</div>
        </div>`
      );

      const marker = new maplibregl.Marker({ element: el })
        .setLngLat([lng, lat])
        .setPopup(popup)
        .addTo(map);
      markersRef.current.push(marker);
    };

    // Layer markers
    if (layers.heritage) {
      PLACES.filter((p) => !p.isHiddenGem).forEach((p) =>
        addMarker(p.lng, p.lat, "#B84A2D", p.name, `${p.category} · ${p.entryFee}`)
      );
    }
    if (layers.hidden) {
      PLACES.filter((p) => p.isHiddenGem).forEach((p) =>
        addMarker(p.lng, p.lat, "#2F5A54", p.name, `Hidden gem · ${p.bestTime}`)
      );
    }
    if (layers.food) {
      EATERIES.forEach((e) =>
        addMarker(e.lng, e.lat, "#D9911E", e.name, `${e.style} · ${e.priceRange}`)
      );
    }
    if (layers.events) {
      EVENTS.forEach((ev) =>
        addMarker(ev.lng, ev.lat, "#5C4766", ev.title, `${ev.dateLabel} · ${ev.venue}`)
      );
    }

    // Active trail polyline
    const sourceId = "active-trail-line";
    const layerId = "active-trail-layer";
    if (map.getLayer(layerId)) map.removeLayer(layerId);
    if (map.getSource(sourceId)) map.removeSource(sourceId);

    if (activeTrail) {
      const coords = activeTrail.stops.map((s) => [s.lng, s.lat] as [number, number]);
      map.addSource(sourceId, {
        type: "geojson",
        data: {
          type: "Feature",
          properties: {},
          geometry: {
            type: "LineString",
            coordinates: coords,
          },
        },
      });
      map.addLayer({
        id: layerId,
        type: "line",
        source: sourceId,
        layout: { "line-join": "round", "line-cap": "round" },
        paint: {
          "line-color": activeTrail.color,
          "line-width": 4,
          "line-dasharray": [1.5, 1],
        },
      });

      activeTrail.stops.forEach((stop, i) => {
        addMarker(
          stop.lng,
          stop.lat,
          activeTrail.color,
          `${i + 1}. ${stop.name}`,
          stop.note,
          String(i + 1)
        );
      });

      // Fit bounds softly
      const bounds = new maplibregl.LngLatBounds();
      coords.forEach((c) => bounds.extend(c));
      map.fitBounds(bounds, { padding: 75, maxZoom: 14, duration: 600 });
    }
  }, [layers, activeTrail, mapReady]);

  function toggleOfflineSave(trail: Trail) {
    try {
      const raw = localStorage.getItem("kolkata_offline_trails");
      const current: Trail[] = raw ? JSON.parse(raw) : [];
      const exists = current.some((t) => t.slug === trail.slug);
      const next = exists
        ? current.filter((t) => t.slug !== trail.slug)
        : [...current, trail];
      localStorage.setItem("kolkata_offline_trails", JSON.stringify(next));
      setSavedTrails(next.map((t) => t.slug));
    } catch {
      // ignore storage errors
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Sidebar */}
      <aside className="lg:col-span-4 space-y-6">
        {/* Layer toggles */}
        <div className="rounded-2xl border border-line bg-ivory p-5 space-y-3">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-ink-muted">
            <Layers className="h-3.5 w-3.5" />
            Map layers
          </p>
          <div className="grid grid-cols-2 gap-2">
            {LAYER_META.map((item) => {
              const on = layers[item.key];
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() =>
                    setLayers((prev) => ({ ...prev, [item.key]: !prev[item.key] }))
                  }
                  className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-medium transition-colors ${
                    on
                      ? "border-ink bg-cream text-ink"
                      : "border-line bg-ivory text-ink-muted"
                  }`}
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: on ? item.color : "#CFC6B8" }}
                  />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Trails selector */}
        <div className="rounded-2xl border border-line bg-ivory p-5 space-y-3">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-terracotta">
            <Route className="h-3.5 w-3.5" />
            Curated Trails
          </p>
          <div className="space-y-2.5">
            {TRAILS.map((trail) => {
              const active = trail.slug === activeTrailSlug;
              const saved = savedTrails.includes(trail.slug);
              return (
                <div
                  key={trail.id}
                  onClick={() => setActiveTrailSlug(trail.slug)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      setActiveTrailSlug(trail.slug);
                    }
                  }}
                  className={`cursor-pointer rounded-xl border p-3.5 transition-all ${
                    active
                      ? "border-terracotta bg-cream"
                      : "border-line hover:border-ink/40"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-serif text-lg font-semibold text-ink">
                        {trail.name}
                      </h3>
                      <p className="text-[11px] text-ink-muted">
                        {trail.duration} · {trail.distanceKm} km · Start {trail.bestStartTime}
                      </p>
                    </div>
                    <span
                      className="mt-1 h-3 w-3 rounded-full shrink-0"
                      style={{ backgroundColor: trail.color }}
                    />
                  </div>
                  <p className="mt-1.5 text-xs text-ink/80">{trail.summary}</p>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1 text-[11px] text-ink-muted">
                      <Clock className="h-3 w-3" /> {trail.stops.length} stops
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleOfflineSave(trail);
                      }}
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                        saved
                          ? "bg-sage text-ivory"
                          : "bg-parchment text-ink hover:bg-ink hover:text-ivory"
                      }`}
                    >
                      {saved ? (
                        <>
                          <Check className="h-3 w-3" /> Saved offline
                        </>
                      ) : (
                        <>
                          <Download className="h-3 w-3" /> Save offline
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </aside>

      {/* Map canvas */}
      <div className="lg:col-span-8 space-y-4">
        <div className="relative h-[540px] w-full overflow-hidden rounded-3xl border border-line bg-parchment">
          <div ref={containerRef} className="h-full w-full" />
          <div className="pointer-events-none absolute left-4 bottom-4 rounded-full bg-ink/80 px-3 py-1 text-[11px] text-ivory backdrop-blur-sm">
            MapLibre GL JS + OpenFreeMap · $0 open vector tiles
          </div>
        </div>

        {/* Ordered stops list */}
        {activeTrail && (
          <div className="rounded-2xl border border-line bg-ivory p-5">
            <h3 className="font-serif text-2xl font-semibold text-ink">
              {activeTrail.name} — Route Stops
            </h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {activeTrail.stops.map((stop, idx) => (
                <div
                  key={stop.name}
                  className="flex gap-3 rounded-xl bg-parchment/60 p-3"
                >
                  <span
                    className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold text-ivory"
                    style={{ backgroundColor: activeTrail.color }}
                  >
                    {idx + 1}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-ink">{stop.name}</p>
                    <p className="mt-0.5 text-xs text-ink-muted">{stop.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
