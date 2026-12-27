import { createFileRoute } from "@tanstack/react-router";
import { PersonalInvitation } from "@/components/wedding/PersonalInvitation";
import { getInviteeName } from "@/lib/invitation.functions";
import {
  invitationPreviewMeta,
  INVITATION_PERSONAL_SHARE_DESCRIPTION,
  INVITATION_SHARE_TITLE,
} from "@/lib/social-preview";

export const Route = createFileRoute("/i/$code")({
  loader: ({ params }) => getInviteeName({ data: { code: params.code } }),
  head: ({ loaderData }) => ({
    meta: loaderData
      ? invitationPreviewMeta(`To.${loaderData}`, INVITATION_PERSONAL_SHARE_DESCRIPTION)
      : invitationPreviewMeta(INVITATION_SHARE_TITLE),
  }),
  component: Page,
});

function Page() {
  const guestName = Route.useLoaderData();
  return <PersonalInvitation guestName={guestName} />;
}
