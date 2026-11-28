import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InvitationInfoResponse } from '../../../interfaces/invitation.interface';
import { confirmedGuestNamesFromInvitation } from '../../../utils/invitation-guests';

@Component({
  selector: 'app-confirmation-status',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './confirmation-status.component.html',
})
export class ConfirmationStatusComponent {
  @Input() invitationData: InvitationInfoResponse | null = null;

  get confirmedGuestNames(): string[] {
    return confirmedGuestNamesFromInvitation(this.invitationData);
  }
}
