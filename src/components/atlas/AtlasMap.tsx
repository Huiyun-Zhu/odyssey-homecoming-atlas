import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { LatLng, LegStyle, PlaceKind } from "@/data/types";
import { cleanOceanPixels } from "./clean-ocean";

export interface MapLine {
  id: string;
  heroId: string;
  coords: LatLng[];
  style: LegStyle;
}

export interface MapMarker {
  id: string;
  heroId: string;
  stageId: string;
  candidateId: string;
  coords: LatLng;
  kind: PlaceKind;
  label: string;
  number?: number;
  state: "normal" | "active" | "small" | "context";
  showLabel: boolean;
}

export interface MapFocus {
  key: string;
  points: LatLng[];
  /** Fit all points; otherwise only move when the point is outside the view. */
  mode: "fit" | "reveal";
}

interface Props {
  lines: MapLine[];
  markers: MapMarker[];
  focus: MapFocus;
  overview: boolean;
  cardOpen: boolean;
  onMarkerClick: (m: MapMarker) => void;
  onLineClick: (heroId: string) => void;
}

const DASH: Record<LegStyle, string | undefined> = {
  attested: undefined,
  inferred: "7 7",
  overland: "1 6",
};

function escapeHtml(s: string) {
  return s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c] ?? c);
}

// Process the original tiles, keeping their land labels, roads and terrain intact.
class CleanOceanLayer extends L.TileLayer {
  override createTile(coords: L.Coords, done: L.DoneCallback): HTMLElement {
    const canvas = document.createElement("canvas");
    const size = this.getTileSize();
    canvas.width = size.x;
    canvas.height = size.y;
    const image = new Image();
    image.crossOrigin = "anonymous";
    image.onload = () => {
      const context = canvas.getContext("2d", { willReadFrequently: true });
      if (!context) { done(new Error("Map tile canvas unavailable"), canvas); return; }
      context.drawImage(image, 0, 0, size.x, size.y);
      try {
        const data = context.getImageData(0, 0, size.x, size.y);
        cleanOceanPixels(data.data, size.x, size.y);
        context.putImageData(data, 0, 0);
        canvas.dataset["loaded"] = "true";
        done(undefined, canvas);
      } catch (error) {
        done(error instanceof Error ? error : new Error("Map tile processing failed"), canvas);
      }
    };
    image.onerror = () => done(new Error("Map tile failed to load"), canvas);
    image.src = this.getTileUrl(coords);
    return canvas;
  }
}

export default function AtlasMap({ lines, markers, focus, overview, cardOpen, onMarkerClick, onLineClick }: Props) {
  const el = useRef<HTMLDivElement>(null);
  const map = useRef<L.Map | null>(null);
  const layer = useRef<L.LayerGroup | null>(null);
  const handlers = useRef({ onMarkerClick, onLineClick });
  handlers.current = { onMarkerClick, onLineClick };

  useEffect(() => {
    if (!el.current) return;
    const m = L.map(el.current, { zoomSnap: 0.25, worldCopyJump: true, minZoom: 3 }).setView([38, 17], 5);
    new CleanOceanLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "© OpenStreetMap contributors",
      maxZoom: 14,
    }).addTo(m);
    layer.current = L.layerGroup().addTo(m);
    map.current = m;
    const ro = new ResizeObserver(() => m.invalidateSize());
    ro.observe(el.current);
    return () => {
      ro.disconnect();
      m.remove();
      map.current = null;
    };
  }, []);

  useEffect(() => {
    const group = layer.current;
    if (!group) return;
    group.clearLayers();
    for (const line of lines) {
      const dash = DASH[line.style];
      const pl = L.polyline(line.coords, {
        className: `route-line hero-${line.heroId} leg-${line.style}${overview ? " is-overview" : ""}`,
        weight: overview ? 2.25 : 3,
        lineCap: "round",
        interactive: overview,
        ...(dash ? { dashArray: dash } : {}),
      });
      if (overview) pl.on("click", () => handlers.current.onLineClick(line.heroId));
      pl.addTo(group);
    }
    for (const mk of markers) {
      const size = mk.state === "small" ? 10 : mk.state === "context" ? 13 : 20;
      const cls = [
        "pm",
        `pm-${mk.kind}`,
        mk.state === "small" ? "is-small" : "",
        mk.state === "context" ? "is-context" : "",
        mk.state === "active" ? "is-active" : "",
      ].join(" ");
      const num = mk.number !== undefined && size === 20 ? String(mk.number) : "";
      const icon = L.divIcon({
        className: `pm-wrap hero-${mk.heroId}`,
        iconSize: [size, size],
        iconAnchor: [size / 2, size / 2],
        html: `<span class="${cls}">${num}</span>${mk.showLabel ? `<span class="pm-label">${escapeHtml(mk.label)}</span>` : ""}`,
      });
      const marker = L.marker(mk.coords, {
        icon,
        title: mk.label,
        alt: mk.label,
        zIndexOffset: mk.state === "active" ? 1000 : mk.showLabel ? 500 : 0,
      });
      if (!mk.showLabel) marker.bindTooltip(mk.label, { direction: "top", offset: [0, -size / 2] });
      marker.on("click", () => handlers.current.onMarkerClick(mk));
      marker.addTo(group);
    }
  }, [lines, markers, overview]);

  const focusRef = useRef(focus);
  focusRef.current = focus;
  const cardRef = useRef(cardOpen);
  cardRef.current = cardOpen;
  useEffect(() => {
    const m = map.current;
    const f = focusRef.current;
    const first = f.points[0];
    if (!m || !first) return;
    const wide = m.getSize().x > 900;
    const right = cardRef.current && wide ? 420 : 40;
    const bounds = L.latLngBounds(f.points);
    if (f.mode === "fit" || f.points.length > 1) {
      m.flyToBounds(bounds, { paddingTopLeft: [40, 40], paddingBottomRight: [right, 40], maxZoom: 8, duration: 0.6 });
      return;
    }
    const visible = m.getBounds().pad(-0.15);
    const pt = m.latLngToContainerPoint(first);
    const hidden = !visible.contains(first) || (wide && cardRef.current && pt.x > m.getSize().x - 420);
    if (hidden) {
      m.flyToBounds(bounds, { paddingTopLeft: [40, 40], paddingBottomRight: [right, 40], maxZoom: Math.max(m.getZoom(), 6.5), duration: 0.6 });
    }
  }, [focus.key]);

  return <div ref={el} className="atlas-map h-full w-full" role="application" aria-label="Map of the returns from Troy" />;
}
