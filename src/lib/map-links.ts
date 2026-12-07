import { WEDDING } from "@/lib/wedding-data";

/** 티맵 앱에서 예식장을 목적지로 설정하는 길찾기 주소입니다. */
export const TMAP_APP_LINK = `tmap://route?goalname=${encodeURIComponent(WEDDING.venue)}&goalx=${WEDDING.lng}&goaly=${WEDDING.lat}`;

export function tmapStoreLink(userAgent: string) {
  return /iPhone|iPad|iPod/i.test(userAgent)
    ? "https://apps.apple.com/kr/app/id431589174"
    : "https://play.google.com/store/apps/details?id=com.skt.tmap.ku";
}
