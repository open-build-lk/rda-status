import { TileLayer } from "react-leaflet";

/**
 * Official OpenStreetMap standard raster tiles. These are keyless and work
 * with Leaflet. CARTO Voyager (`basemaps.cartocdn.com`) stopped serving
 * tiles without an API key and returns an "API KEY REQUIRED" placeholder.
 *
 * The app's light/dark UI theme does not switch basemap styles. Every map
 * uses this single light street style.
 *
 * Tile usage: https://operations.osmfoundation.org/policies/tiles/
 */
export const BASEMAP_URL = "https://tile.openstreetmap.org/{z}/{x}/{y}.png";

export const BASEMAP_ATTRIBUTION =
  '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';

/** OSM standard tiles are published through zoom 19. */
export const BASEMAP_MAX_ZOOM = 19;

export function BasemapTileLayer() {
  return (
    <TileLayer
      attribution={BASEMAP_ATTRIBUTION}
      url={BASEMAP_URL}
      maxZoom={BASEMAP_MAX_ZOOM}
    />
  );
}
