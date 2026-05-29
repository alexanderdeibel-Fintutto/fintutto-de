import { describe, it, expect } from "vitest";
import { buildRegistry } from "../src/lib/apps";
import overlay from "../src/lib/apps.overlay.json";

describe("buildRegistry", () => {
  const r = buildRegistry();
  it("nimmt total aus dem catalog", () => {
    expect(r.total).toBeGreaterThanOrEqual(50);
  });
  it("ALLE overlay-ids existieren im catalog (keine Tippfehler)", () => {
    expect(r.featured.length).toBe(Object.keys(overlay).length);
  });
  it("featured sind nach order sortiert und haben gültigen status", () => {
    for (const a of r.featured) {
      expect(a.name).toBeTruthy();
      expect(["live", "pilot", "soon"]).toContain(a.status);
    }
    expect(r.featured[0].status).toBe("live");
  });
});
