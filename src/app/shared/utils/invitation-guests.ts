import type { InvitationInfoResponse } from '../interfaces/invitation.interface';

export function confirmedGuestNamesFromInvitation(
  invitationData: InvitationInfoResponse | null,
): string[] {
  if (!invitationData) {
    return [];
  }

  const { invitation } = invitationData.data;

  if (invitation.guests?.length) {
    return invitation.guests.map((guest) => guest.name);
  }

  return invitation.name ? [invitation.name] : [];
}