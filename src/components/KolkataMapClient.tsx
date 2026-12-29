"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import * as maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import {
  Bookmark,
  Check,
  Clock,
  Compass,
  ExternalLink,
  Layers,
  MapPin,
  RefreshCw,
  Route,
  TrainFront,
} from "lucide-react";
import {
  EATERIES,
  EVENTS,
  METRO_STATIONS,
  PLACES,
  TRAILS,
  type Trail,
} from "@/data/kolkata";

type LayerKey = "heritage" | "food" | "hidden" | "events" | "metro";

const LAYER_META: { key: LayerKey; label: string; color: string }[] = [
  { key: "heritage", label: "Landmarks", color: "#B84A2D" },
  { key: "food", label: "Food Spots", color: "#D9911E" },
  { key: "hidden", label: "Hidden Gems", color: "#2F5A54" },
  { key: "metro", label: "Metro Hubs", color: "#1D4E89" },
  { key: "events", label: "What's On", color: "#5C4766" },
];

function checkWebGL2Support(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2");
    return Boolean(gl);
  } catch {
    return false;
  }
}

function getInitialSavedTrails(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem("kolkata_bookmarked_trails");
    if (!raw) return [];
    const parsed = JSON.parse(raw) as string[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function buildPopupNode(title: string, subtitle: string, mapsUrl?: string) {
  const wrapper = document.createElement("div");
  wrapper.style.maxWidth = "230px";

  const titleEl = document.createElement("div");
  titleEl.style.fontWeight = "700";
  titleEl.style.fontSize = "13px";
  titleEl.style.color = "#181614";
  titleEl.style.marginBottom = "3px";
  titleEl.textContent = title;
  wrapper.appendChild(titleEl);

  const subEl = document.createElement("div");
  subEl.style.fontSize = "11px";
  subEl.style.color = "#5c544b";
  subEl.style.lineHeight = "1.45";
  subEl.textContent = subtitle;
  wrapper.appendChild(subEl);

  if (mapsUrl) {
    const link = document.createElement("a");
    link.href = mapsUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.style.display = "inline-block";
    link.style.marginTop = "7px";
    link.style.fontSize = "11px";
    link.style.fontWeight = "600";
    link.style.color = "#b84a2d";
    link.style.textDecoration = "underline";
    link.textContent = "Open in Google Maps →";
    wrapper.appendChild(link);
  }

  return wrapper;
}

function resolveFocusedItem(
  focusSlug: string,
  eaterySlug: string,
  eventSlug: string
) {
  if (focusSlug) {
    const p = PLACES.find((x) => x.slug === focusSlug);
    if (p) {
      return {
        title: p.name,
        subtitle: `${p.category} · ${p.hours}`,
        address: p.address,
        metro: p.nearestMetro,
        lat: p.lat,
        lng: p.lng,
        mapsUrl: p.googleMapsUrl,
      };
    }
  }
  if (eaterySlug) {
    const e = EATERIES.find((x) => x.slug === eaterySlug);
    if (e) {
      return {
        title: e.name,
        subtitle: `${e.style} · ${e.hours}`,
        address: e.address,
        metro: e.nearestMetro,
        lat: e.lat,
        lng: e.lng,
        mapsUrl: e.googleMapsUrl,
      };
    }
  }
  if (eventSlug) {
    const ev = EVENTS.find((x) => x.slug === eventSlug);
    if (ev) {
      return {
        title: ev.title,
        subtitle: `${ev.dateLabel} · ${ev.venue}`,
        address: ev.address,
        metro: "Confirm venue directions before travel",
        lat: ev.lat,
        lng: ev.lng,
        mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
          `${ev.venue}, Kolkata`
        )}`,
      };
    }
  }
  return null;
}

function googleMapsTrailUrl(trail: Trail) {
  const waypoints = trail.stops
    .slice(1, -1)
    .map((s) => `${s.lat},${s.lng}`)
    .join("|");
  const origin = `${trail.stops[0].lat},${trail.stops[0].lng}`;
  const dest = `${trail.stops[trail.stops.length - 1].lat},${trail.stops[trail.stops.length - 1].lng}`;
  const base = `https://www.google.com/maps/dir/?api=1&travelmode=walking&origin=${origin}&destination=${dest}`;
  return waypoints ? `${base}&waypoints=${encodeURIComponent(waypoints)}` : base;
}

export function KolkataMapClient({
  initialTrailSlug = "",
  initialFocusSlug = "",
  initialEaterySlug = "",
  initialEventSlug = "",
}: {
  initialTrailSlug?: string;
  initialFocusSlug?: string;
  initialEaterySlug?: string;
  initialEventSlug?: string;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const markersRef = useRef<maplibregl.Marker[]>([]);
  const focusedOnceRef = useRef(false);

  const hasExplicitFocus = Boolean(
    initialFocusSlug || initialEaterySlug || initialEventSlug
  );

  const [layers, setLayers] = useState<Record<LayerKey, boolean>>({
    heritage: true,
    food: true,
    hidden: true,
    metro: Boolean(initialFocusSlug || initialEaterySlug),
    events: Boolean(initialEventSlug),
  });
  const [activeTrailSlug, setActiveTrailSlug] = useState(
    initialTrailSlug || (hasExplicitFocus ? "" : TRAILS[0].slug)
  );
  const [savedTrails, setSavedTrails] = useState<string[]>(getInitialSavedTrails);
  const [mapReady, setMapReady] = useState(false);
  const [mapStatus, setMapStatus] = useState<"checking" | "supported" | "fallback">("checking");
  const [retryCount, setRetryCount] = useState(0);

  const activeTrail: Trail | undefined = useMemo(
    () => TRAILS.find((t) => t.slug === activeTrailSlug),
    [activeTrailSlug]
  );

  const focusedSummary = useMemo(
    () => resolveFocusedItem(initialFocusSlug, initialEaterySlug, initialEventSlug),
    [initialFocusSlug, initialEaterySlug, initialEventSlug]
  );

  // Gracefully detect WebGL2 BEFORE instantiating MapLibre — never crash the route
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    if (!checkWebGL2Support()) {
      const id = window.requestAnimationFrame(() => setMapStatus("fallback"));
      return () => window.cancelAnimationFrame(id);
    }

    const target = resolveFocusedItem(
      initialFocusSlug,
      initialEaterySlug,
      initialEventSlug
    );
    const initialCenter: [number, number] = target
      ? [target.lng, target.lat]
      : [88.356, 22.567];

    let map: maplibregl.Map | null = null;
    try {
      map = new maplibregl.Map({
        container: containerRef.current,
        style: "https://tiles.openfreemap.org/styles/positron",
        center: initialCenter,
        zoom: target ? 15 : 12.2,
        attributionControl: { compact: true },
      });
    } catch {
      const id = window.requestAnimationFrame(() => setMapStatus("fallback"));
      return () => window.cancelAnimationFrame(id);
    }

    const id = window.requestAnimationFrame(() => setMapStatus("supported"));

    map.addControl(
      new maplibregl.NavigationControl({ showCompass: false }),
      "top-right"
    );

    map.on("error", () => {
      // Keep interactive fallback available if GPU/context is lost mid-session
      if (!map || map.isMoving()) return;
    });

    map.on("load", () => {
      setMapReady(true);
    });

    mapRef.current = map;

    return () => {
      window.cancelAnimationFrame(id);
      markersRef.current.forEach((m) => m.remove());
      markersRef.current = [];
      map?.remove();
      mapRef.current = null;
      setMapReady(false);
    };
  }, [initialFocusSlug, initialEaterySlug, initialEventSlug, retryCount]);

  // Sync markers + active trail polyline when WebGL map is active
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady || mapStatus !== "supported") return;

    markersRef.current.forEach((m) => m.remove());
    markersRef.current = [];

    const addMarker = (
      lng: number,
      lat: number,
      color: string,
      title: string,
      subtitle: string,
      options?: { label?: string; mapsUrl?: string; openPopup?: boolean; size?: number }
    ) => {
      const size = options?.size ?? (options?.label ? 26 : 15);
      const el = document.createElement("button");
      el.type = "button";
      el.setAttribute("aria-label", title);
      el.style.width = `${size}px`;
      el.style.height = `${size}px`;
      el.style.borderRadius = "9999px";
      el.style.backgroundColor = color;
      el.style.border = "2.5px solid #fffdf9";
      el.style.boxShadow = "0 2px 10px rgba(24,22,20,0.35)";
      el.style.cursor = "pointer";
      el.style.padding = "0";
      if (options?.label) {
        el.style.color = "#fffdf9";
        el.style.fontSize = "11px";
        el.style.fontWeight = "700";
        el.style.display = "flex";
        el.style.alignItems = "center";
        el.style.justifyContent = "center";
        el.textContent = options.label;
      }

      const popup = new maplibregl.Popup({ offset: 16 }).setDOMContent(
        buildPopupNode(title, subtitle, options?.mapsUrl)
      );

      const marker = new maplibregl.Marker({ element: el })
        .setLngLat([lng, lat])
        .setPopup(popup)
        .addTo(map);
      if (options?.openPopup) {
        marker.togglePopup();
      }
      markersRef.current.push(marker);
    };

    if (layers.heritage) {
      PLACES.filter((p) => !p.isHiddenGem).forEach((p) =>
        addMarker(p.lng, p.lat, "#B84A2D", p.name, `${p.category} · ${p.entryFee}`, {
          mapsUrl: p.googleMapsUrl,
        })
      );
    }
    if (layers.hidden) {
      PLACES.filter((p) => p.isHiddenGem).forEach((p) =>
        addMarker(p.lng, p.lat, "#2F5A54", p.name, `Hidden gem · ${p.bestTime}`, {
          mapsUrl: p.googleMapsUrl,
        })
      );
    }
    if (layers.food) {
      EATERIES.forEach((e) =>
        addMarker(e.lng, e.lat, "#D9911E", e.name, `${e.style} · ${e.priceRange}`, {
          mapsUrl: e.googleMapsUrl,
        })
      );
    }
    if (layers.metro) {
      METRO_STATIONS.forEach((m) =>
        addMarker(m.lng, m.lat, "#1D4E89", m.name, `${m.line} Line · ${m.note}`, {
          label: "M",
          size: 22,
        })
      );
    }
    if (layers.events) {
      EVENTS.forEach((ev) =>
        addMarker(ev.lng, ev.lat, "#5C4766", ev.title, `${ev.dateLabel} · ${ev.venue}`, {
          mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
            `${ev.venue}, Kolkata`
          )}`,
        })
      );
    }

    const sourceId = "active-trail-line";
    const layerId = "active-trail-layer";
    if (map.getLayer(layerId)) map.removeLayer(layerId);
    if (map.getSource(sourceId)) map.removeSource(sourceId);

    const target = resolveFocusedItem(
      initialFocusSlug,
      initialEaterySlug,
      initialEventSlug
    );

    if (activeTrail) {
      const coords = activeTrail.stops.map(
        (s) => [s.lng, s.lat] as [number, number]
      );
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
          {
            label: String(i + 1),
            mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
              `${stop.name}, Kolkata`
            )}`,
          }
        );
      });

      if (!target || focusedOnceRef.current) {
        const bounds = new maplibregl.LngLatBounds();
        coords.forEach((c) => bounds.extend(c));
        map.fitBounds(bounds, { padding: 75, maxZoom: 14, duration: 600 });
      }
    }

    if (target) {
      const shouldFly = !focusedOnceRef.current;
      focusedOnceRef.current = true;
      addMarker(target.lng, target.lat, "#181614", target.title, target.subtitle, {
        label: "★",
        size: 30,
        mapsUrl: target.mapsUrl,
        openPopup: shouldFly,
      });
      if (shouldFly) {
        map.flyTo({ center: [target.lng, target.lat], zoom: 15, duration: 500 });
      }
    }
  }, [
    layers,
    activeTrail,
    mapReady,
    mapStatus,
    initialFocusSlug,
    initialEaterySlug,
    initialEventSlug,
  ]);

  function toggleBookmark(trailSlug: string) {
    setSavedTrails((prev) => {
      const next = prev.includes(trailSlug)
        ? prev.filter((s) => s !== trailSlug)
        : [...prev, trailSlug];
      try {
        window.localStorage.setItem("kolkata_bookmarked_trails", JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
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
                  aria-pressed={on}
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
          <p className="inline-flex items-center gap-1.5 text-[11px] text-ink-muted pt-1">
            <TrainFront className="h-3.5 w-3.5 text-[#1D4E89]" />
            Toggle Metro Hubs to plan fastest north–south jumps.
          </p>
        </div>

        {/* Trails selector */}
        <div className="rounded-2xl border border-line bg-ivory p-5 space-y-3">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-terracotta">
            <Route className="h-3.5 w-3.5" />
            Curated Trails &amp; Puja Zones
          </p>
          <div className="space-y-2.5">
            {TRAILS.map((trail) => {
              const active = trail.slug === activeTrailSlug;
              const saved = savedTrails.includes(trail.slug);
              return (
                <div
                  key={trail.id}
                  className={`rounded-xl border p-3.5 transition-all ${
                    active
                      ? "border-terracotta bg-cream"
                      : "border-line hover:border-ink/40"
                  }`}
                >
                  <button
                    type="button"
                    aria-pressed={active}
                    onClick={() => setActiveTrailSlug(trail.slug)}
                    className="w-full text-left"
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
                  </button>
                  <div className="mt-3 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 text-[11px] text-ink-muted">
                      <Clock className="h-3 w-3" /> {trail.stops.length} stops
                    </span>
                    <button
                      type="button"
                      aria-pressed={saved}
                      onClick={() => toggleBookmark(trail.slug)}
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                        saved
                          ? "bg-sage text-ivory"
                          : "bg-parchment text-ink hover:bg-ink hover:text-ivory"
                      }`}
                    >
                      {saved ? (
                        <>
                          <Check className="h-3 w-3" /> Saved
                        </>
                      ) : (
                        <>
                          <Bookmark className="h-3 w-3" /> Save trail
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
          <p className="text-[11px] text-ink-muted leading-relaxed">
            Bookmarks persist in this browser. Dashed map lines connect stop order — open any trail in Google Maps for street-level walking directions.
          </p>
        </div>
      </aside>

      {/* Map canvas or graceful non-WebGL2 fallback */}
      <div className="lg:col-span-8 space-y-4">
        {focusedSummary && (
          <div className="rounded-2xl border border-ink/20 bg-ivory p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-0.5">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-terracotta">
                Selected location
              </p>
              <h2 className="font-serif text-2xl font-semibold text-ink">
                {focusedSummary.title}
              </h2>
              <p className="text-xs text-ink-muted">
                {focusedSummary.address} · {focusedSummary.metro}
              </p>
            </div>
            <a
              href={focusedSummary.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-terracotta px-4 py-2 text-xs font-semibold text-ivory hover:bg-terracotta-dark transition-colors"
            >
              Directions <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        )}

        {mapStatus === "fallback" ? (
          <div className="rounded-3xl border border-line bg-parchment/75 p-8 sm:p-10 space-y-5">
            <div className="flex items-start gap-3">
              <Compass className="h-6 w-6 text-terracotta shrink-0 mt-0.5" />
              <div className="space-y-2">
                <h2 className="font-serif text-3xl font-semibold text-ink">
                  Guided Route View (No WebGL2 Required)
                </h2>
                <p className="text-sm leading-relaxed text-ink-muted max-w-xl">
                  This browser or device does not expose WebGL2 graphics for the
                  interactive vector canvas. Every trail stop, Metro station,
                  coordinate, and walking direction link remains fully usable below.
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setMapStatus("checking");
                      setRetryCount((c) => c + 1);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full border border-ink/25 bg-ivory px-4 py-2 text-xs font-semibold text-ink hover:border-ink"
                  >
                    <RefreshCw className="h-3.5 w-3.5" /> Retry interactive map
                  </button>
                  {activeTrail && (
                    <a
                      href={googleMapsTrailUrl(activeTrail)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-terracotta px-4 py-2 text-xs font-semibold text-ivory hover:bg-terracotta-dark"
                    >
                      Open full walk in Google Maps <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>

            {layers.metro && (
              <div className="border-t border-line pt-4 space-y-2">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#1D4E89]">
                  Key Metro Hubs
                </p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {METRO_STATIONS.slice(0, 6).map((m) => (
                    <div
                      key={m.name}
                      className="rounded-xl bg-ivory border border-line px-3.5 py-2.5 text-xs"
                    >
                      <strong className="text-ink">{m.name}</strong> ({m.line} Line)
                      <p className="text-ink-muted mt-0.5">{m.note}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="relative h-[540px] w-full overflow-hidden rounded-3xl border border-line bg-parchment">
            <div ref={containerRef} className="h-full w-full" />
          </div>
        )}

        {/* Ordered stops list (always visible in BOTH WebGL2 and fallback modes) */}
        {activeTrail && (
          <div className="rounded-2xl border border-line bg-ivory p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-serif text-2xl font-semibold text-ink">
                  {activeTrail.name} — Route Stops
                </h3>
                <p className="text-xs text-ink-muted">
                  Suggested start {activeTrail.bestStartTime} · ~{activeTrail.distanceKm} km walking
                </p>
              </div>
              <a
                href={googleMapsTrailUrl(activeTrail)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-ivory hover:bg-terracotta transition-colors"
              >
                Open walking route <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {activeTrail.stops.map((stop, idx) => (
                <div
                  key={stop.name}
                  className="flex gap-3 rounded-xl bg-parchment/60 p-3.5"
                >
                  <span
                    className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold text-ivory"
                    style={{ backgroundColor: activeTrail.color }}
                  >
                    {idx + 1}
                  </span>
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-ink">{stop.name}</p>
                    <p className="text-xs text-ink-muted">{stop.note}</p>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                        `${stop.lat},${stop.lng}`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-medium text-terracotta hover:underline"
                    >
                      <MapPin className="h-3 w-3" /> {stop.lat.toFixed(4)}, {stop.lng.toFixed(4)} →
                    </a>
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
