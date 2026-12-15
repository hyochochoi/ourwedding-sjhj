import { describe, expect, it } from "vitest";
import {
  invitationPreviewMeta,
  INVITATION_SHARE_DATE,
  INVITATION_SHARE_LOCATION,
} from "./social-preview";

describe("invitation share preview", () => {
  it("places the ceremony date and venue in separate Open Graph fields", () => {
    const meta = invitationPreviewMeta("Invitation");

    expect(meta).toContainEqual({ property: "og:title", content: INVITATION_SHARE_DATE });
    expect(meta).toContainEqual({
      property: "og:description",
      content: INVITATION_SHARE_LOCATION,
    });
  });
});
