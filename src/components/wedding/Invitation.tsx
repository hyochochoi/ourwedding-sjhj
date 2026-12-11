import { Section } from "@/components/wedding/Section";
import { WEDDING } from "@/lib/wedding-data";

const HANDWRITTEN_LINES = [
  { text: "함께 있을 때 가장 나 다운 사람이 되게 하고,", width: 1215, height: 65 },
  { text: "함께 있을 때 미래를 꿈꾸게 하는 사람을 만나", width: 1345, height: 67 },
  { text: "올 봄, 결혼을 합니다.", width: 643, height: 73 },
  { text: "부부라는 이름으로 시작하는 뜻 깊은 순간을", width: 1013, height: 70 },
  { text: "소중한 걸음으로 축복해주시면 감사하겠습니다.", width: 1121, height: 70 },
];

const HANDWRITTEN_STRIP_LAYOUT = [
  "w-[94%] -rotate-1",
  "mt-2 w-full rotate-[0.8deg]",
  "mt-2 w-[58%] -rotate-2",
  "mt-5 w-[82%] rotate-[0.6deg]",
  "mt-2 w-[86%] -rotate-[1.2deg]",
];

export function Invitation() {
  return (
    <Section eyebrow="Invitation" title="초대합니다">
      <div className="relative mx-auto my-6 w-[calc(100%+1rem)] max-w-[390px] -translate-x-2 px-1">
        <div className="relative flex items-center justify-center px-3 py-4 text-paper-foreground">
          <div className="flex w-full flex-col items-center justify-center">
            {HANDWRITTEN_LINES.map((line, index) => (
              <div
                key={line.text}
                className={`invitation-handwriting-strip ${HANDWRITTEN_STRIP_LAYOUT[index]}`}
              >
                <img
                  src={`/handwritten-invitation/line-${String(index + 1).padStart(2, "0")}.png?v=black4`}
                  alt={line.text}
                  width={line.width}
                  height={line.height}
                  loading="eager"
                  decoding="sync"
                  draggable={false}
                  className="no-zoom block h-auto w-full object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 space-y-2 text-center text-[0.95rem] text-foreground/80">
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
