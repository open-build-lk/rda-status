/**
 * Resolve the CARTO basemap key from Worker bindings or process env.
 *
 * Production currently binds the uppercase name `CARTO_API_KEY`. The original
 * wiring used lowercase `carto_api_key`. Either name enables Voyager tiles.
 * Empty or whitespace-only values are ignored so one blank binding cannot hide
 * a usable key stored under the other name.
 */
export function readCartoApiKey(
  source: Record<string, unknown> | null | undefined
): string | null {
  if (!source) return null;

  return firstNonEmpty(source.CARTO_API_KEY, source.carto_api_key);
}

function firstNonEmpty(...values: unknown[]): string | null {
  for (const value of values) {
    if (typeof value !== "string") continue;
    const trimmed = value.trim();
    if (trimmed) return trimmed;
  }
  return null;
}
