import { useEffect } from "react";
import { Link2, Share2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/wedding/Section";
import {
  INVITATION_GENERAL_SHARE_DESCRIPTION,
  INVITATION_PERSONAL_SHARE_DESCRIPTION,
  INVITATION_SHARE_TITLE,
} from "@/lib/social-preview";
import { WEDDING } from "@/lib/wedding-data";
import { initializeKakaoShare, sendKakaoInvitation } from "@/lib/kakao-share";

export function ThankYou({ guestName }: { guestName?: string | null }) {
  const invitee = guestName?.trim();
  const shareTitle = invitee ? `To.${invitee}` : INVITATION_SHARE_TITLE;
  const shareDescription = invitee
    ? INVITATION_PERSONAL_SHARE_DESCRIPTION
    : INVITATION_GENERAL_SHARE_DESCRIPTION;

  useEffect(() => {
    void initializeKakaoShare().catch((error: unknown) => {
      console.error("Failed to initialize Kakao share", error);
    });
  }, []);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast.success("청첩장 링크가 복사되었습니다");
    } catch {
      toast.error("링크 복사에 실패했어요.");
    }
  }

  function share() {
    try {
      sendKakaoInvitation({
        title: shareTitle,
        description: shareDescription,
        url: window.location.href,
      });
    } catch (error) {
      console.error("Failed to share invitation with Kakao", error);
      toast.error("카카오톡 공유를 시작하지 못했어요. 잠시 후 다시 시도해 주세요.");
    }
  }

  return (
    <Section id="thank-you" eyebrow="Thank you" title="감사합니다" className="pb-10">
      <video
        className="aspect-video w-full rounded-2xl border border-border/70 bg-black object-contain"
        src="/thank-you-video.mp4"
        controls
        playsInline
        preload="metadata"
        muted
        aria-label="감사 영상"
      />
      <p className="mt-7 text-center text-sm leading-relaxed text-foreground/90">
        저희 두 사람의 시작을
        <br />
        함께해 주셔서 감사합니다.
      </p>
      <p className="mt-2 text-center text-sm font-medium text-primary">
        {WEDDING.groom.name} · {WEDDING.bride.name} 올림
      </p>
      <div className="mt-6 grid grid-cols-2 gap-2">
        <Button variant="secondary" className="rounded-full" onClick={share}>
          <Share2 className="size-4" /> 카카오톡 공유
        </Button>
        <Button variant="secondary" className="rounded-full" onClick={copyLink}>
          <Link2 className="size-4" /> 링크 복사
        </Button>
      </div>
    </Section>
  );
}
