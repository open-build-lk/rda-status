import { describe, expect, test } from "bun:test";
import { readCartoApiKey } from "./cartoApiKey";

describe("readCartoApiKey", () => {
  test("returns null when neither name is set", () => {
    expect(readCartoApiKey({})).toBeNull();
    expect(readCartoApiKey(undefined)).toBeNull();
    expect(readCartoApiKey(null)).toBeNull();
  });

  test("reads uppercase CARTO_API_KEY", () => {
    expect(readCartoApiKey({ CARTO_API_KEY: "upper-key" })).toBe("upper-key");
  });

  test("reads lowercase carto_api_key", () => {
    expect(readCartoApiKey({ carto_api_key: "lower-key" })).toBe("lower-key");
  });

  test("trims surrounding whitespace", () => {
    expect(readCartoApiKey({ CARTO_API_KEY: "  upper-key  " })).toBe("upper-key");
    expect(readCartoApiKey({ carto_api_key: "  lower-key  " })).toBe("lower-key");
  });

  test("ignores an empty uppercase value and uses lowercase", () => {
    expect(
      readCartoApiKey({ CARTO_API_KEY: "", carto_api_key: "lower-key" })
    ).toBe("lower-key");
    expect(
      readCartoApiKey({ CARTO_API_KEY: "   ", carto_api_key: "lower-key" })
    ).toBe("lower-key");
  });

  test("ignores an empty lowercase value and uses uppercase", () => {
    expect(
      readCartoApiKey({ CARTO_API_KEY: "upper-key", carto_api_key: "" })
    ).toBe("upper-key");
    expect(
      readCartoApiKey({ CARTO_API_KEY: "upper-key", carto_api_key: "   " })
    ).toBe("upper-key");
  });

  test("returns null when both names are present but empty", () => {
    expect(
      readCartoApiKey({ CARTO_API_KEY: "", carto_api_key: "  " })
    ).toBeNull();
  });

  test("prefers a non-empty uppercase value when both names are set", () => {
    expect(
      readCartoApiKey({
        CARTO_API_KEY: "upper-key",
        carto_api_key: "lower-key",
      })
    ).toBe("upper-key");
  });

  test("ignores non-string values", () => {
    expect(
      readCartoApiKey({ CARTO_API_KEY: 123, carto_api_key: "lower-key" })
    ).toBe("lower-key");
  });
});
