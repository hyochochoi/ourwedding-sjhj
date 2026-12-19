import { describe, expect, it } from "vitest";
import {
  invitationPreviewMeta,
  INVITATION_SHARE_DESCRIPTION,
  INVITATION_SHARE_TITLE,
} from "./social-preview";

describe("invitation share preview", () => {
  it("keeps the existing title and puts the date and venue on separate description lines", () => {
    const meta = invitationPreviewMeta(INVITATION_SHARE_TITLE);

    expect(meta).toContainEqual({ property: "og:title", content: INVITATION_SHARE_TITLE });
    expect(meta).toContainEqual({
      property: "og:description",
      content: INVITATION_SHARE_DESCRIPTION,
    });
    expect(INVITATION_SHARE_DESCRIPTION).toBe(
      "2027년 03월 14일 일요일 오후 1시\n일산 웨스턴빌리프 9F",
    );
  });
});
