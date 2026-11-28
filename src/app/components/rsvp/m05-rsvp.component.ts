import { Component, DestroyRef, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { combineLatest, Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { MODEL_05_INFO } from '../../constants/m05-info';
import { ConfirmationModalHostComponent } from '../../shared/components/confirmations/confirmation-modal-host.component';
import type { InvitationInfoResponse } from '../../shared/interfaces/invitation.interface';
import { hasResponded, invitationStatusView } from '../../shared/interfaces/invitation.interface';
import type { RsvpView } from '../../shared/interfaces/rsvp-view.interface';
import { InvitationStateService } from '../../shared/services/invitation-state.service';
import { confirmedGuestNamesFromInvitation } from '../../shared/utils/invitation-guests';
import { ModalFlowService } from '../../shared/services/modal-flow.service';

@Component({
  selector: 'app-m05-rsvp',
  standalone: true,
  imports: [
    CommonModule,
    ConfirmationModalHostComponent,
  ],
  templateUrl: './m05-rsvp.component.html',
})
export class M05RsvpComponent implements OnInit {
  readonly info = MODEL_05_INFO.rsvp;
  readonly view$: Observable<RsvpView>;

  isConfirmationModalVisible = false;

  private readonly destroyRef = inject(DestroyRef);

  constructor(
    private invitationStateService: InvitationStateService,
    private modalFlowService: ModalFlowService,
  ) {
    this.view$ = combineLatest([
      this.invitationStateService.invitationData$,
      this.invitationStateService.error$,
    ]).pipe(
      map(([invitationData, error]): RsvpView => {
        const status = invitationStatusView(invitationData?.data.invitation.status);
        return {
          invitationData,
          error,
          isConfirmed: status.isAccepted,
          isDeclined: status.isDeclined,
        };
      }),
    );
  }

  ngOnInit(): void {
    this.invitationStateService.error$
      .pipe(
        filter((error): error is string => !!error),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe(() => {
        this.isConfirmationModalVisible = false;
      });

    this.modalFlowService.openConfirmationModal$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.openConfirmation());
  }

  showRsvpPhoto(view: RsvpView): boolean {
    return !view.isConfirmed && !view.isDeclined && !view.error;
  }

  confirmedGuests(invitationData: InvitationInfoResponse | null): string[] {
    return confirmedGuestNamesFromInvitation(invitationData);
  }

  padGuestIndex(value: number): string {
    return value < 10 ? `0${value}` : `${value}`;
  }

  openConfirmation(): void {
    const status = this.invitationStateService.getInvitationData()?.data.invitation.status;
    if (hasResponded(status) || this.invitationStateService.getError()) {
      return;
    }
    this.isConfirmationModalVisible = true;
  }

  closeConfirmationModal(): void {
    this.isConfirmationModalVisible = false;
  }
}
