import { useEffect, useState } from "react";
import { TileLayer } from "react-leaflet";

/**
 * CARTO Voyager when a CARTO API key is available, otherwise keyless
 * OpenStreetMap standard tiles.
 *
 * The key is read from:
 * 1. Worker runtime config at GET /api/v1/map/basemap-config
 *    (Cloudflare secret/var `CARTO_API_KEY` or `carto_api_key`, or local `.dev.vars`)
 * 2. Build-time `__CARTO_API_KEY__`, inlined when either name is set
 *    in the Workers Builds / Vite build environment
 *
 * The app's light/dark UI theme does not switch basemap styles.
 */

const OSM_URL = "https://tile.openstreetmap.org/{z}/{x}/{y}.png";
const OSM_ATTRIBUTION =
  '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';
const OSM_MAX_ZOOM = 19;

const CARTO_ATTRIBUTION =
  '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, &copy; <a href="https://carto.com/attributions">CARTO</a>';
const CARTO_MAX_ZOOM = 20;

function buildTimeCartoApiKey(): string | null {
  const key = typeof __CARTO_API_KEY__ === "string" ? __CARTO_API_KEY__.trim() : "";
  return key || null;
}

let basemapConfigPromise: Promise<string | null> | null = null;

async function loadCartoApiKey(): Promise<string | null> {
  if (!basemapConfigPromise) {
    basemapConfigPromise = (async () => {
      try {
        const response = await fetch("/api/v1/map/basemap-config", {
          cache: "no-store",
        });
        if (response.ok) {
          const data = (await response.json()) as { cartoApiKey?: string | null };
          const runtimeKey = data.cartoApiKey?.trim();
          if (runtimeKey) return runtimeKey;
        }
      } catch {
        // Fall through to the build-time key or the OSM fallback.
      }
      return buildTimeCartoApiKey();
    })();
  }
  return basemapConfigPromise;
}

function cartoVoyagerUrl(apiKey: string): string {
  return `https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png?key=${encodeURIComponent(apiKey)}`;
}

export function BasemapTileLayer() {
  const [cartoApiKey, setCartoApiKey] = useState<string | null | undefined>(
    undefined
  );

  useEffect(() => {
    let cancelled = false;
    loadCartoApiKey().then((key) => {
      if (!cancelled) setCartoApiKey(key);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  // Wait for config so we never request CARTO tiles without a key.
  if (cartoApiKey === undefined) return null;

  if (cartoApiKey) {
    return (
      <TileLayer
        attribution={CARTO_ATTRIBUTION}
        url={cartoVoyagerUrl(cartoApiKey)}
        subdomains="abcd"
        maxZoom={CARTO_MAX_ZOOM}
      />
    );
  }

  return (
    <TileLayer
      attribution={OSM_ATTRIBUTION}
      url={OSM_URL}
      maxZoom={OSM_MAX_ZOOM}
    />
  );
}
