import { Section } from "@/components/wedding/Section";
import { WEDDING } from "@/lib/wedding-data";

const HANDWRITTEN_LINES = [
  "함께 있을 때 가장 나 다운 사람이 되게 하고,",
  "함께 있을 때 미래를 꿈꾸게 하는 사람을 만나",
  "올 봄, 결혼을 합니다.",
  "부부라는 이름으로 시작하는 뜻 깊은 순간을",
  "소중한 걸음으로 축복해주시면 감사하겠습니다.",
];

function Tape({ className }: { className: string }) {
  return <span className={`absolute z-20 h-5 w-16 ${className}`} aria-hidden />;
}

export function Invitation() {
  return (
    <Section eyebrow="Invitation" title="초대합니다">
      <div className="relative mx-auto my-10 max-w-[360px] px-1">
        <Tape className="-top-2 left-1/2 -translate-x-1/2 -rotate-3 bg-tape-blush" />
        <div className="invitation-letter relative flex min-h-[440px] items-center justify-center rounded-md px-4 py-12 text-paper-foreground">
          <div className="flex w-full flex-col items-center justify-center">
            {HANDWRITTEN_LINES.map((line, index) => (
              <img
                key={line}
                src={`/handwritten-invitation/line-${String(index + 1).padStart(2, "0")}.png?v=black4`}
                alt={line}
                width={index === 3 ? 1013 : index === 4 ? 1121 : 1280}
                height={70}
                loading="eager"
                decoding="sync"
                draggable={false}
                className={`no-zoom h-auto object-contain ${
                  index === 0
                    ? "w-[94%]"
                    : index === 1
                      ? "mt-5 w-[100%]"
                      : index === 2
                        ? "mt-5 w-[52%]"
                        : index === 3
                          ? "mt-14 w-[82%]"
                          : "mt-5 w-[86%]"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="mt-10 space-y-3 text-center text-[0.95rem] text-foreground/80">
        <p className="flex flex-wrap items-baseline justify-center gap-x-2 gap-y-1">
          <span>
          {WEDDING.groom.father} · {WEDDING.groom.mother}
          <span className="text-xs">의 장남</span>
          </span>
          <strong className="font-bold">{WEDDING.groom.name}</strong>
        </p>
        <p className="flex flex-wrap items-baseline justify-center gap-x-2 gap-y-1">
          <span>
          {WEDDING.bride.father} · {WEDDING.bride.mother}
          <span className="text-xs">의 장녀</span>
          </span>
          <strong className="font-bold">{WEDDING.bride.name}</strong>
        </p>
      </div>
    </Section>
  );
}
