import { describe, expect, it } from "vitest";
import { WEDDING } from "./wedding-data";
import {
  KAKAO_MAP_LINK,
  NAVER_MAP_LINK,
  TMAP_APP_LINK,
  tmapAppLink,
  tmapStoreLink,
} from "./map-links";

describe("venue map links", () => {
  it("searches the exact wedding address in Naver and Kakao Maps", () => {
    const address = encodeURIComponent(
      "경기도 고양시 일산동구 정발산로 24, 웨스턴 타워 3차 웨스턴 빌리프 웨딩홀 9층",
    );

    expect(WEDDING.address).toBe(
      "경기도 고양시 일산동구 정발산로 24, 웨스턴 타워 3차 웨스턴 빌리프 웨딩홀 9층",
    );
    expect(NAVER_MAP_LINK).toBe(`https://map.naver.com/p/search/${address}`);
    expect(KAKAO_MAP_LINK).toBe(`https://map.kakao.com/link/search/${address}`);
  });
});

describe("TMAP directions", () => {
  it("opens the exact venue with longitude, latitude, and address", () => {
    expect(TMAP_APP_LINK).toBe(
      `tmap://route?goalx=126.77264&goaly=37.65478&goalname=${encodeURIComponent(WEDDING.address)}`,
    );
  });

  it("uses the iOS destination parameters on iPhone", () => {
    expect(tmapAppLink("Mozilla/5.0 (iPhone)")).toBe(
      `tmap://route?rGoX=126.77264&rGoY=37.65478&rGoName=${encodeURIComponent(WEDDING.address)}`,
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
