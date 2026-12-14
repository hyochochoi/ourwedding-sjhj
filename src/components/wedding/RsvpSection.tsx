import { useState } from "react";
import { Section } from "@/components/wedding/Section";
import { RsvpForm } from "@/components/wedding/RsvpForm";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function RsvpSection({ guestName }: { guestName?: string }) {
  const [open, setOpen] = useState("");
  return (
    <Section eyebrow="RSVP" title="참석 여부">
      <p className="mb-5 text-center text-xs leading-relaxed text-muted-foreground">
        참석 여부를 아직 전하지 못하셨다면,
        <br />
        아래 버튼을 클릭하여 전달 가능합니다.
      </p>
      <Accordion type="single" collapsible value={open} onValueChange={setOpen}>
        <AccordionItem value="rsvp" className="soft-card overflow-hidden border-b-0 px-4">
          <AccordionTrigger className="text-sm hover:no-underline">
            참석 여부 전달하기
          </AccordionTrigger>
          <AccordionContent className="pb-4">
            <RsvpForm
              onDone={() => setOpen("")}
              onCancel={() => setOpen("")}
              defaultName={guestName ?? ""}
            />
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </Section>
  );
}
