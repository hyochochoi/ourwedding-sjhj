import { SHARE_PHOTO_URL } from "@/lib/wedding-photos";

export const INVITATION_SHARE_TITLE = "2027.03.14 | 이상진♥최효정 결혼합니다.";
export const INVITATION_SHARE_DATE = "2027년 03월 14일 일요일 오후 1시";
export const INVITATION_SHARE_LOCATION = "웨스턴빌리프 웨딩홀 9층";
export const INVITATION_GENERAL_SHARE_DESCRIPTION = `일요일 오후 1시\r\n${INVITATION_SHARE_LOCATION}`;
export const INVITATION_PERSONAL_SHARE_DESCRIPTION = `${INVITATION_SHARE_DATE}\r\n${INVITATION_SHARE_LOCATION}`;

export function invitationPreviewMeta(
  title: string,
  description = INVITATION_GENERAL_SHARE_DESCRIPTION,
) {
  return [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:image", content: SHARE_PHOTO_URL },
    { property: "og:image:width", content: "768" },
    { property: "og:image:height", content: "1152" },
    { property: "og:image:alt", content: "이상진과 최효정의 웨딩 사진" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:image", content: SHARE_PHOTO_URL },
  ];
}
