import { describe, expect, it } from "vitest";
import { TMAP_APP_LINK, tmapStoreLink } from "./map-links";
import { WEDDING } from "./wedding-data";

describe("TMAP directions", () => {
  it("opens the venue with longitude as x and latitude as y", () => {
    expect(TMAP_APP_LINK).toBe(
      `tmap://route?goalname=${encodeURIComponent(WEDDING.venue)}&goalx=126.77264&goaly=37.65478`,
    );
  });

  it("uses the matching app store when TMAP is not installed", () => {
    expect(tmapStoreLink("Mozilla/5.0 (iPhone)")).toContain("apps.apple.com");
    expect(tmapStoreLink("Mozilla/5.0 (Android)")).toContain("play.google.com");
  });
});
