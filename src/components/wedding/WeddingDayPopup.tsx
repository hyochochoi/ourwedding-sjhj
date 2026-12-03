import { useState, type ReactNode } from "react";
import { CalendarHeart, Gift, ImagePlus, Star, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Location } from "@/components/wedding/Location";
import { VenueInfo } from "@/components/wedding/VenueInfo";
import { Accounts } from "@/components/wedding/Accounts";
import { GuestPhotosSection } from "@/components/wedding/GuestPhotos";

type View = "menu" | "info" | "gift" | "photos";

const ITEMS: { id: Exclude<View, "menu">; label: string; icon: typeof Gift }[] = [
  { id: "info", label: "예식 정보 보기", icon: CalendarHeart },
  { id: "gift", label: "마음 전하실 곳", icon: Gift },
  { id: "photos", label: "사진/동영상 보내기", icon: ImagePlus },
];

export function WeddingDayPopup() {
  const [view, setView] = useState<View | null>("menu");
  if (!view) return null;

  const content: Record<Exclude<View, "menu">, ReactNode> = {
    info: (
      <>
        <Location />
        <VenueInfo />
      </>
    ),
    gift: <Accounts />,
    photos: <GuestPhotosSection />,
  };

  if (view !== "menu") {
    return (
      <div className="dotted-bg fixed inset-0 z-[60] mx-auto max-w-[480px] overflow-y-auto bg-background">
        <div className="sticky top-0 z-10 flex justify-between bg-background/90 px-4 py-3 backdrop-blur">
          <Button variant="ghost" size="sm" onClick={() => setView("menu")}>
            뒤로
          </Button>
          <Button variant="ghost" size="icon" aria-label="닫기" onClick={() => setView(null)}>
            <X className="size-5" />
          </Button>
        </div>
        {content[view]}
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-background/80 px-6">
      <div className="relative w-full max-w-[340px] rounded-3xl bg-paper px-6 pb-7 pt-8 text-center text-paper-foreground shadow-xl">
        <button
          type="button"
          aria-label="닫기"
          className="absolute right-4 top-4 text-paper-foreground/70"
          onClick={() => setView(null)}
        >
          <X className="size-5" />
        </button>
        <div className="flex justify-center gap-2 text-primary">
          <Star className="size-3 fill-current" />
          <Star className="size-4 fill-current" />
          <Star className="size-3 fill-current" />
        </div>
        <p className="mt-3 text-lg font-semibold tracking-[0.3em]">WEDDING DAY</p>
        <p className="mt-4 text-sm leading-relaxed text-paper-foreground/75">
          함께해 주셔서 감사합니다.
          <br />
          원하시는 항목을 선택해 주세요.
        </p>
        <div className="mt-6 space-y-3">
          {ITEMS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setView(id)}
              className="flex w-full items-center justify-center gap-2 border border-paper-foreground/25 py-3.5 text-base font-medium"
            >
              <Icon className="size-5" />
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
