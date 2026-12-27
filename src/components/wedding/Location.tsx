import { BusFront, CarFront, Copy, MapPin, Phone, TrainFront } from "lucide-react";
import { toast } from "sonner";
import { Section } from "@/components/wedding/Section";
import { Button } from "@/components/ui/button";
import { WEDDING } from "@/lib/wedding-data";
import {
  KAKAO_MAP_LINK,
  NAVER_MAP_LINK,
  TMAP_APP_LINK,
  tmapAppLink,
  tmapStoreLink,
} from "@/lib/map-links";
import { KakaoMap } from "@/components/wedding/KakaoMap";
import parkingGuide from "@/assets/parking-guide.jpeg.asset.json";

const MAP_LINKS = [
  { label: "네이버지도", href: NAVER_MAP_LINK },
  { label: "카카오맵", href: KAKAO_MAP_LINK },
];

const DIRECTIONS = [
  {
    label: "지하철",
    Icon: TrainFront,
    items: [
      <>
        <strong>3호선 정발산역 1번 출구</strong> · 도보 10분
      </>,
      <>
        <strong>3호선 마두역 4번 출구</strong> · 도보 10분
      </>,
    ],
  },
  {
    label: "버스",
    Icon: BusFront,
    items: [
      <>
        <strong>일산 동구청(중)</strong> · 도보 7분
      </>,
    ],
  },
  {
    label: "셔틀",
    Icon: BusFront,
    items: [
      <>
        <strong>마두역 4번 출구</strong> (순환 셔틀 운행)
      </>,
    ],
  },
  {
    label: "주차",
    Icon: CarFront,
    items: [
      <>
        <strong>웨스턴타워 3차 B동 지하주차장</strong> (1,300대 가능)
      </>,
      <>
        B2층 주차 시 CGV 엘리베이터 탑승 후 B1층 하차
        <br />→ 건너편 6, 7호기 엘리베이터 이용 · <strong>9층 웨딩홀</strong>
      </>,
    ],
  },
] as const;

export function Location() {
  function openTmap() {
    const userAgent = navigator.userAgent;
    if (!/Android|iPhone|iPad|iPod/i.test(userAgent)) {
      toast.info("티맵 길찾기는 스마트폰의 티맵 앱에서 열 수 있어요.");
      return;
    }

    const clearFallback = () => window.clearTimeout(fallbackTimer);
    const fallbackTimer = window.setTimeout(() => {
      document.removeEventListener("visibilitychange", clearFallback);
      if (!document.hidden) window.location.href = tmapStoreLink(userAgent);
    }, 1500);
    document.addEventListener("visibilitychange", clearFallback, { once: true });
    window.location.href = tmapAppLink(userAgent);
  }

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(WEDDING.address);
      toast.success("주소가 복사되었습니다");
    } catch {
      toast.error("복사에 실패했어요. 주소를 다시 눌러 복사해 주세요.");
    }
  }

  return (
    <Section eyebrow="Location" title="오시는 길">
      <div className="soft-card space-y-2 p-5 text-center">
        <p className="serif-title text-base">
          {WEDDING.venue} {WEDDING.hall}
        </p>
        <p className="whitespace-pre-line text-xs leading-relaxed text-muted-foreground">
          {WEDDING.address.replace(", ", ",\n")}
        </p>
        <Button
          variant="ghost"
          size="sm"
          className="rounded-full text-primary"
          onClick={copyAddress}
        >
          <Copy className="size-3.5" /> 주소 복사
        </Button>
        <Button variant="ghost" size="sm" className="rounded-full text-primary" asChild>
          <a href="tel:0318158588" aria-label="웨스턴빌리프 전화 문의 031-815-8588">
            <Phone className="size-3.5" /> 031-815-8588
          </a>
        </Button>
      </div>

      <div className="mt-3 overflow-hidden rounded-2xl border border-border">
        <KakaoMap />
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2">
        {MAP_LINKS.map((link) => (
          <Button
            key={link.label}
            variant="secondary"
            className="rounded-full px-2 text-xs"
            asChild
          >
            <a href={link.href} target="_blank" rel="noreferrer">
              <MapPin className="size-3.5" /> {link.label}
            </a>
          </Button>
        ))}
        <Button variant="secondary" className="rounded-full px-2 text-xs" asChild>
          <a
            href={TMAP_APP_LINK}
            onClick={(event) => {
              event.preventDefault();
              openTmap();
            }}
          >
            <MapPin className="size-3.5" /> TMAP
          </a>
        </Button>
      </div>

      <div className="mt-6 divide-y divide-border/90 border-y border-border/90">
        {DIRECTIONS.map(({ label, Icon, items }) => (
          <section key={label} className="grid grid-cols-[1.25rem_1fr] gap-3 py-4">
            <Icon
              className="mt-0.5 size-4 text-foreground/70"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <div className="min-w-0">
              <h3 className="w-fit rounded-sm bg-tape-blush px-1.5 py-0.5 text-sm font-normal text-paper-foreground shadow-[0_1px_2px_rgba(0,0,0,0.12)]">
                {label}
              </h3>
              <ul className="mt-1 space-y-1 text-sm leading-relaxed text-foreground/80">
                {items.map((line, index) => (
                  <li key={`${label}-${index}`} className="break-keep">
                    {line}
                  </li>
                ))}
              </ul>
              {label === "주차" && (
                <figure className="mt-4">
                  <img
                    src={parkingGuide.url}
                    alt={`B동 지하주차장에서 ${WEDDING.venue} ${WEDDING.hall} 엘리베이터를 안내하는 표지`}
                    width={1920}
                    height={1441}
                    loading="lazy"
                    className="w-full rounded-xl border border-border/70 object-cover"
                  />
                </figure>
              )}
            </div>
          </section>
        ))}
      </div>
    </Section>
  );
}
