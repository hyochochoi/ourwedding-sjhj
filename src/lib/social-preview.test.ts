import { describe, expect, it } from "vitest";
import {
  invitationPreviewMeta,
  INVITATION_SHARE_DESCRIPTION,
  INVITATION_SHARE_TITLE,
} from "./social-preview";
import { SHARE_PHOTO_URL } from "./wedding-photos";

describe("invitation share preview", () => {
  it("uses the requested general-link title and puts the date and venue on separate description lines", () => {
    const meta = invitationPreviewMeta(INVITATION_SHARE_TITLE);

    expect(INVITATION_SHARE_TITLE).toBe("2027.03.14 | 이상진♥최효정 결혼합니다.");
    expect(meta).toContainEqual({ title: "2027.03.14 | 이상진♥최효정 결혼합니다." });
    expect(meta).toContainEqual({ property: "og:title", content: INVITATION_SHARE_TITLE });
    expect(meta).toContainEqual({
      property: "og:description",
      content: INVITATION_SHARE_DESCRIPTION,
    });
    expect(meta).toContainEqual({ property: "og:image", content: SHARE_PHOTO_URL });
    expect(INVITATION_SHARE_DESCRIPTION).toBe(
      "2027년 03월 14일 일요일 오후 1시\n일산 웨스턴빌리프 9F",
    );
  });

  it("uses the invitee name as the personal-link title and keeps the same description", () => {
    const meta = invitationPreviewMeta("To.OOO");

    expect(meta).toContainEqual({ property: "og:title", content: "To.OOO" });
    expect(meta).toContainEqual({
      property: "og:description",
      content: INVITATION_SHARE_DESCRIPTION,
    });
  });
});
