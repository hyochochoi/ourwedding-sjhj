import { describe, expect, it } from "vitest";
import { TMAP_APP_LINK, tmapAppLink, tmapStoreLink } from "./map-links";

describe("TMAP directions", () => {
  it("opens the venue with longitude as x and latitude as y", () => {
    expect(TMAP_APP_LINK).toBe(
      "tmap://route?goalx=126.77264&goaly=37.65478",
    );
  });

  it("uses the iOS destination parameters on iPhone", () => {
    expect(tmapAppLink("Mozilla/5.0 (iPhone)")).toBe(
      "tmap://route?rGoX=126.77264&rGoY=37.65478",
    );
  });

  it("keeps the Android destination parameters on Android", () => {
    expect(tmapAppLink("Mozilla/5.0 (Android)")).toBe(TMAP_APP_LINK);
  });

  it("uses the matching app store when TMAP is not installed", () => {
    expect(tmapStoreLink("Mozilla/5.0 (iPhone)")).toContain("apps.apple.com");
    expect(tmapStoreLink("Mozilla/5.0 (Android)")).toContain("play.google.com");
  });
});
