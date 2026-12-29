import { Component, DestroyRef, OnInit, inject } from '@angular/core';
import { TitleCasePipe } from '@angular/common';
import { interval } from 'rxjs';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import Calendar03Icon from '@hugeicons/core-free-icons/Calendar03Icon';
import { MODEL_05_INFO } from '../../constants/copy/m05.constant';
import { MODEL_05_IDENTITY } from '../../constants/identity/m05.constant';
import { COUNTDOWN_TICK_MS } from '../../shared/constants/timing/ui-timing.constant';
import { buildCalendarMonth } from '../../shared/utils/calendar-month';
import {
  CountdownParts,
  padCountdownValue,
  remainingCountdown,
} from '../../shared/utils/countdown';

@Component({
  selector: 'app-m05-invitation',
  standalone: true,
  imports: [TitleCasePipe, HugeiconsIconComponent],
  templateUrl: './m05-invitation.component.html',
})
export class M05InvitationComponent implements OnInit {
  readonly info = MODEL_05_INFO.invitation;
  readonly identity = MODEL_05_IDENTITY.invitation;
  readonly calendar = buildCalendarMonth(this.identity.targetDate);
  readonly CalendarIcon = Calendar03Icon;
  readonly pad = padCountdownValue;

  countdown: CountdownParts = remainingCountdown(this.identity.targetDate);

  private readonly destroyRef = inject(DestroyRef);

  ngOnInit(): void {
    const subscription = interval(COUNTDOWN_TICK_MS).subscribe(() => {
      this.countdown = remainingCountdown(this.identity.targetDate);
    });

    this.destroyRef.onDestroy(() => subscription.unsubscribe());
  }
}
