export const KAKAO_JS_KEY =
  import.meta.env["VITE_KAKAO_MAP_KEY"] || "45e030ffdede598b85a726096551427a";

type KakaoLink = {
  webUrl: string;
  mobileWebUrl: string;
};

type KakaoFeedTemplate = {
  objectType: "feed";
  content: {
    title: string;
    description: string;
    imageUrl: string;
    link: KakaoLink;
  };
  buttons: Array<{
    title: string;
    link: KakaoLink;
  }>;
};

interface KakaoSdk {
  init: (appKey: string) => void;
  isInitialized: () => boolean;
  Share: {
    sendDefault: (template: KakaoFeedTemplate) => void;
  };
}

declare global {
  interface Window {
    Kakao?: KakaoSdk;
  }
}

let sdkPromise: Promise<KakaoSdk> | undefined;

export function initializeKakaoShare() {
  if (!KAKAO_JS_KEY) {
    return Promise.reject(new Error("Kakao JavaScript key is not configured."));
  }

  if (window.Kakao) {
    if (!window.Kakao.isInitialized()) window.Kakao.init(KAKAO_JS_KEY);
    return Promise.resolve(window.Kakao);
  }

  if (!sdkPromise) {
    sdkPromise = new Promise<KakaoSdk>((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "https://t1.kakaocdn.net/kakao_js_sdk/2.7.4/kakao.min.js";
      script.async = true;
      script.onload = () => {
        if (window.Kakao) resolve(window.Kakao);
        else reject(new Error("Kakao JavaScript SDK did not initialize."));
      };
      script.onerror = () => reject(new Error("Failed to load Kakao JavaScript SDK."));
      document.head.appendChild(script);
    }).catch((error: unknown) => {
      sdkPromise = undefined;
      throw error;
    });
  }

  return sdkPromise.then((kakao) => {
    if (!kakao.isInitialized()) kakao.init(KAKAO_JS_KEY);
    return kakao;
  });
}

export function sendKakaoInvitation({
  title,
  description,
  url,
}: {
  title: string;
  description: string;
  url: string;
}) {
  const kakao = window.Kakao;
  if (!kakao?.isInitialized()) {
    throw new Error("Kakao share is not initialized.");
  }

  const link = { webUrl: url, mobileWebUrl: url };
  kakao.Share.sendDefault({
    objectType: "feed",
    content: {
      title,
      description,
      imageUrl: `${window.location.origin}/og-wedding.jpg`,
      link,
    },
    buttons: [{ title: "청첩장 보러가기", link }],
  });
}
