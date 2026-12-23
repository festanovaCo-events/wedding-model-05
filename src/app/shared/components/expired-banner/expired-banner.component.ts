import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EXPIRED_INVITATION_COPY } from '../../constants/copy/expired-invitation.constant';

@Component({
  selector: 'app-expired-banner',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './expired-banner.component.html',
  styleUrl: './expired-banner.component.css',
})
export class ExpiredBannerComponent {
  @Input({ required: true }) deadline!: string;

  readonly copy = EXPIRED_INVITATION_COPY;
}
