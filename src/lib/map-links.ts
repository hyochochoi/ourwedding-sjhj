import { WEDDING } from "@/lib/wedding-data";

/** 장소 검색 없이 좌표를 목적지로 전달해 티맵 내부의 POI 오류를 피합니다. */
export const TMAP_APP_LINK = `tmap://route?goalx=${WEDDING.lng}&goaly=${WEDDING.lat}`;

/** 아이폰 티맵은 안드로이드와 다른 좌표 파라미터를 요구합니다. */
export function tmapAppLink(userAgent: string) {
  return /iPhone|iPad|iPod/i.test(userAgent)
    ? `tmap://route?rGoX=${WEDDING.lng}&rGoY=${WEDDING.lat}`
    : TMAP_APP_LINK;
}

export function tmapStoreLink(userAgent: string) {
  return /iPhone|iPad|iPod/i.test(userAgent)
    ? "https://apps.apple.com/kr/app/id431589174"
    : "https://play.google.com/store/apps/details?id=com.skt.tmap.ku";
}
