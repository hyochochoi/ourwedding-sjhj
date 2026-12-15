import heroPhoto from "@/assets/wedding-hero-portrait.jpeg.asset.json";

export const COVER_PHOTO = heroPhoto.url;
export const SHARE_PHOTO_URL = "https://ourwedding-sjhj.lovable.app/og-wedding.jpg";
const weddingPhotoFiles = [
  "01.jpg",
  "02.jpg",
  "03.jpg",
  "04.jpg",
  "05.jpg",
  "06.jpg",
  "07.jpg",
  "08.jpg",
  "09.jpg",
  "10.jpg",
  "11.jpg",
  "12.jpg",
  "13.jpg",
  "14.jpg",
  "15.jpg",
  "16.jpg",
  "17.jpg",
  "18.jpg",
  "19.jpg",
  "20.jpg",
  "21.jpg",
  "22.jpg",
  "23.jpg",
  "24.jpg",
] as const;

const GALLERY_VERSION = "20261215-2";

const weddingPhotoDimensions: Record<number, { width: number; height: number }> = {
  2: { width: 768, height: 1152 },
  11: { width: 768, height: 1147 },
  4: { width: 1353, height: 2048 },
  15: { width: 1536, height: 2048 },
  21: { width: 1365, height: 2048 },
  24: { width: 2048, height: 1365 },
};

export const WEDDING_PHOTOS = weddingPhotoFiles.map((file, i) => ({
  src: `/wedding-gallery/${file}?v=${GALLERY_VERSION}`,
  displaySrc: `/wedding-gallery/display/${file}?v=${GALLERY_VERSION}`,
  previewSrc: `/wedding-gallery/thumbs/${file}?v=${GALLERY_VERSION}`,
  alt: `상진과 효정의 순간 ${i + 1}`,
  ...(weddingPhotoDimensions[i + 1] ?? { width: 1365, height: 2048 }),
}));
const invitationFilmPhotoFiles = [
  "KakaoTalk_20261107_115540288.jpg",
  "KakaoTalk_20261107_115540288_01.jpg",
  "KakaoTalk_20261107_115540288_02.jpg",
  "KakaoTalk_20261107_115540288_03.jpg",
  "KakaoTalk_20261107_115540288_04.jpg",
  "KakaoTalk_20261107_115540288_05.jpg",
  "KakaoTalk_20261107_115540288_06.jpg",
  "KakaoTalk_20261107_115540288_07.jpg",
  "KakaoTalk_20261107_115540288_09.jpg",
  "KakaoTalk_20261107_115540288_10.jpg",
  "KakaoTalk_20261107_115540288_11.jpg",
  "KakaoTalk_20261107_115540288_12.jpg",
  "KakaoTalk_20261107_115540288_15.jpg",
  "KakaoTalk_20261107_115540288_16.jpg",
  "KakaoTalk_20261107_115540288_18.jpg",
  "KakaoTalk_20261107_115540288_19.jpg",
  "KakaoTalk_20261107_115540288_20.jpg",
  "KakaoTalk_20261107_115540288_21.jpg",
  "KakaoTalk_20261107_115540288_22.jpg",
  "KakaoTalk_20261107_115729175.jpg",
  "KakaoTalk_20261107_115729175_01.jpg",
  "KakaoTalk_20261107_115729175_02.jpg",
  "KakaoTalk_20261107_115729175_03.jpg",
  "KakaoTalk_20261107_115729175_04.jpg",
  "KakaoTalk_20261107_115729175_05.jpg",
  "KakaoTalk_20261107_115729175_06.jpg",
  "KakaoTalk_20261107_115729175_07.jpg",
] as const;
export const INVITATION_FILM_PHOTOS = invitationFilmPhotoFiles.map((file, i) => ({
  src: `/invitation-film/${file}`,
  alt: `상진과 효정의 추억 ${i + 1}`,
}));
