import { Component, DestroyRef, OnInit, inject } from '@angular/core';
import { TitleCasePipe } from '@angular/common';
import { interval } from 'rxjs';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import { Calendar03Icon } from '@hugeicons/core-free-icons';
import { MODEL_05_INFO } from '../../constants/m05-info';
import { COMPONENT_TIMINGS } from '../../shared/constants/component-timings';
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
  readonly calendar = buildCalendarMonth(this.info.targetDate);
  readonly CalendarIcon = Calendar03Icon;
  readonly pad = padCountdownValue;

  countdown: CountdownParts = remainingCountdown(this.info.targetDate);

  private readonly destroyRef = inject(DestroyRef);

  ngOnInit(): void {
    const subscription = interval(COMPONENT_TIMINGS.countdownTickMs).subscribe(() => {
      this.countdown = remainingCountdown(this.info.targetDate);
    });

    this.destroyRef.onDestroy(() => subscription.unsubscribe());
  }
}
