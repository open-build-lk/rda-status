import { describe, expect, test } from "bun:test";
import { mapRoutes } from "./map";

async function basemapConfig(env: Record<string, string>) {
  const response = await mapRoutes.request(
    "/basemap-config",
    {},
    env
  );
  return {
    status: response.status,
    cacheControl: response.headers.get("Cache-Control"),
    body: (await response.json()) as { cartoApiKey: string | null },
  };
}

describe("GET /basemap-config", () => {
  test("returns the uppercase CARTO_API_KEY binding", async () => {
    const result = await basemapConfig({ CARTO_API_KEY: "upper-key" });
    expect(result.status).toBe(200);
    expect(result.cacheControl).toBe("no-store");
    expect(result.body).toEqual({ cartoApiKey: "upper-key" });
  });

  test("returns the lowercase carto_api_key binding", async () => {
    const result = await basemapConfig({ carto_api_key: "lower-key" });
    expect(result.body).toEqual({ cartoApiKey: "lower-key" });
  });

  test("uses lowercase when uppercase is present but empty", async () => {
    const result = await basemapConfig({
      CARTO_API_KEY: "  ",
      carto_api_key: "lower-key",
    });
    expect(result.body).toEqual({ cartoApiKey: "lower-key" });
  });

  test("uses uppercase when lowercase is present but empty", async () => {
    const result = await basemapConfig({
      CARTO_API_KEY: "upper-key",
      carto_api_key: "",
    });
    expect(result.body).toEqual({ cartoApiKey: "upper-key" });
  });

  test("returns null when neither name has a usable key", async () => {
    const result = await basemapConfig({
      CARTO_API_KEY: "",
      carto_api_key: "   ",
    });
    expect(result.body).toEqual({ cartoApiKey: null });
  });
});
