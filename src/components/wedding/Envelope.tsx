import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { RsvpForm } from "@/components/wedding/RsvpForm";
import { cn } from "@/lib/utils";
import { WEDDING_PHOTOS } from "@/lib/wedding-photos";

const STAMP_PHOTO = WEDDING_PHOTOS[1]?.src ?? WEDDING_PHOTOS[0]?.src ?? "";

type Phase = "closed" | "opening" | "rising" | "open";

const SHIMMER_FLAKES = [
  { top: "8%", left: "14%", size: 5, delay: "0s" },
  { top: "17%", left: "78%", size: 4, delay: "1.2s" },
  { top: "27%", left: "40%", size: 3, delay: "2.6s" },
  { top: "72%", left: "12%", size: 5, delay: "0.7s" },
  { top: "80%", left: "66%", size: 4, delay: "3.1s" },
  { top: "90%", left: "34%", size: 3, delay: "1.9s" },
  { top: "64%", left: "88%", size: 4, delay: "3.8s" },
  { top: "4%", left: "56%", size: 3, delay: "2.2s" },
];

export function Envelope({ guestName, onClose }: { guestName: string; onClose: () => void }) {
  const [phase, setPhase] = useState<Phase>("closed");
  const [showRsvp, setShowRsvp] = useState(false);
  const [leaving, setLeaving] = useState(false);

  function close() {
    if (leaving) return;
    setLeaving(true);
    timer.current = setTimeout(onClose, 600);
  }
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  function open() {
    if (phase !== "closed") return;
    if (typeof navigator !== "undefined" && "vibrate" in navigator) navigator.vibrate(15);
    setPhase("opening");
    timer.current = setTimeout(() => {
      setPhase("rising");
      timer.current = setTimeout(() => setPhase("open"), 1300);
    }, 500);
  }

  const lifted = phase === "rising" || phase === "open";

  return (
    <div
      className={cn(
        "stationery-intro fixed inset-0 z-50 overflow-y-auto px-[18px] text-foreground",
        leaving && "intro-leaving",
      )}
    >
      {SHIMMER_FLAKES.map((f) => (
        <span
          key={f.top + f.left}
          className="intro-shimmer"
          style={{ top: f.top, left: f.left, width: f.size, height: f.size, animationDelay: f.delay }}
          aria-hidden
        />
      ))}
      <div className="mx-auto flex min-h-full w-full max-w-[440px] flex-col items-center justify-center py-12">
        <div className={cn("envelope-welcome", phase !== "closed" && "envelope-welcome-hidden")}>
          <h1 className="intro-heading text-center">I N V I T A T I O N</h1>
        </div>

        <Button
          type="button"
          variant="ghost"
          onClick={open}
          aria-label="봉투 열기"
          className={cn(
            "envelope-stage reference-envelope relative block h-auto w-full shrink-0 rounded-none p-0 hover:bg-transparent",
            
            phase === "closed" ? "mt-4" : "mt-16",
          )}
        >
          {/* 봉투 안쪽 */}
          <div className="envelope-back absolute inset-0 bg-envelope" />

          {/* 카드 */}
          <div
            className={cn(
              "invitation-paper absolute inset-x-[12%] bottom-2 z-[5] h-[90%] bg-paper px-3 pt-5 text-center text-paper-foreground shadow-sm",
              lifted && "letter-rise-now z-[9]",
            )}
          >
            <p className="whitespace-nowrap font-display text-[2.2rem] leading-none text-paper-foreground">
              Save the Date
            </p>
            <p className="mt-2 whitespace-nowrap text-[0.82rem] font-medium tracking-[0.08em] text-paper-foreground">
              이상진 <span className="mx-1">·</span> 최효정
            </p>
            <p className="mt-3 text-sm">To. {guestName.replace(/님$/, "")}님</p>
            <div className="mt-4 space-y-1 text-[0.7rem] leading-snug tracking-wide text-paper-foreground/90">
              <p>2027.03.14 일요일 1:00 PM</p>
              <p>일산 웨스턴빌리프 웨딩홀(9F)</p>
            </div>
          </div>

          {/* 앞 주머니: 좌우·아래 접힘 */}
          <svg
            viewBox="0 0 100 70"
            preserveAspectRatio="none"
            className="envelope-front pointer-events-none absolute inset-0 z-10 !size-full"
            aria-hidden
          >
            <path d="M0 0 L52 40 L0 70 Z" className="fill-envelope" />
            <path d="M100 0 L48 40 L100 70 Z" className="fill-envelope" />
            <path d="M0 70 L50 34 L100 70 Z" className="fill-envelope" />
            <path
              d="M0 70 L50 34 L100 70"
              className="intro-fold-highlight"
              strokeWidth="0.34"
              fill="none"
            />
            <path
              d="M0.2 0.2 L0.2 69.8 L99.8 69.8 L99.8 0.2"
              className="intro-paper-edge"
              strokeWidth="0.2"
              fill="none"
            />
          </svg>

          <div
            className="envelope-finish pointer-events-none absolute inset-0 z-[15]"
            aria-hidden
          />
          {/* 덮개 */}
          <div
            className={cn(
              "envelope-flap pointer-events-none absolute inset-x-0 top-0 !h-[68%] !w-full",
              phase === "closed"
                ? "z-20"
                : phase === "opening"
                  ? "flap-open z-20"
                  : "flap-open z-[1]",
            )}
            aria-hidden
          >
            <div className="intro-flap-paper absolute inset-0" />
            <svg viewBox="0 0 100 40" preserveAspectRatio="none" className="absolute inset-0 !size-full">
              <path
                d="M0 0 L50 40 L100 0"
                className="intro-flap-crease"
                strokeWidth="0.65"
                fill="none"
              />
              <path d="M0 0.15 H100" className="intro-paper-edge" strokeWidth="0.3" fill="none" />
            </svg>
          </div>

          {/* 우표 */}
          <div
            className={cn(
              "intro-stamp pointer-events-none absolute z-30 flex flex-col items-center transition-all duration-500",
              phase === "closed" ? "opacity-100" : "scale-110 opacity-0",
            )}
            aria-hidden
          >
            <span className="mb-2 text-[0.6rem] text-paper-foreground/80">TAP TO ENTER</span>
            <span className="intro-stamp-pulse stamp-edge block aspect-[4/5] w-full p-[5px] drop-shadow-md">
              <img src={STAMP_PHOTO} alt="" className="size-full object-cover" />
            </span>
          </div>
        </Button>

        {phase === "closed" && (
          <div className="intro-footer mt-6 space-y-2 text-center">
            <p className="text-base">2027.03.14 1:00 PM</p>
            <p className="text-sm">WESTERN BELIF WEDDING 9F</p>
          </div>
        )}

        {phase === "open" && (
          <div className="envelope-details animate-in fade-in slide-in-from-bottom-3 mt-8 w-full duration-500">
            <div className="space-y-2">
              {showRsvp ? (
                <div className="soft-card p-4">
                  <RsvpForm
                    onDone={close}
                    onCancel={() => setShowRsvp(false)}
                    defaultName={guestName === "소중한 분" ? "" : guestName}
                  />
                </div>
              ) : (
                <>
                  <Button className="w-full rounded-full" onClick={() => setShowRsvp(true)}>
                    참석 여부 알려주기
                  </Button>
                  <Button variant="secondary" className="w-full rounded-full" onClick={close}>
                    청첩장 열어보기
                  </Button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
