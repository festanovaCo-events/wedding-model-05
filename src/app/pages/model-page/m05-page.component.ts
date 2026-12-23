import { Component, DestroyRef, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { EMPTY } from 'rxjs';
import { catchError, filter, switchMap } from 'rxjs/operators';
import { MODEL_05_INFO } from '../../constants/copy/m05.constant';
import { APP_ROUTES, PREVIEW_QUERY_PARAM, PREVIEW_QUERY_VALUE, TOKEN_QUERY_PARAM } from '../../shared/constants/navigation/app-routes.constant';
import { M05HeroComponent } from '../../components/hero/m05-hero.component';
import { M05InvitationComponent } from '../../components/invitation/m05-invitation.component';
import { M05StoryComponent } from '../../components/story/m05-story.component';
import { M05GalleryComponent } from '../../components/gallery/m05-gallery.component';
import { M05EventsComponent } from '../../components/events/m05-events.component';
import { M05PartyComponent } from '../../components/party/m05-party.component';
import { M05RsvpComponent } from '../../components/rsvp/m05-rsvp.component';
import { M05FaqComponent } from '../../components/faq/m05-faq.component';
import { M05ClosingComponent } from '../../components/closing/m05-closing.component';
import { ModalComponent } from '../../shared/components/common/modal/modal.component';
import { ConfirmationGuideStore } from '../../shared/services/confirmation-guide.store';
import { ModalFlowService } from '../../shared/services/modal-flow.service';
import { InvitationStateService } from '../../shared/services/invitation-state.service';
import { InvitationInfoResponse, hasResponded } from '../../shared/interfaces/invitation.interface';
import { shouldShowExpiredInvitationPage } from '../../shared/utils/confirmation-deadline';

@Component({
  selector: 'app-m05-page',
  standalone: true,
  imports: [
    CommonModule,
    M05HeroComponent,
    M05InvitationComponent,
    M05StoryComponent,
    M05GalleryComponent,
    M05EventsComponent,
    M05PartyComponent,
    M05RsvpComponent,
    M05FaqComponent,
    M05ClosingComponent,
    ModalComponent,
  ],
  templateUrl: './m05-page.component.html',
})
export class M05PageComponent implements OnInit {
  readonly guide = MODEL_05_INFO.confirmationGuide;
  showConfirmationGuide = false;

  private readonly destroyRef = inject(DestroyRef);
  private welcomeAccepted = false;
  private invitationLoadPending = false;
  private isPreviewMode = false;

  constructor(
    private modalFlowService: ModalFlowService,
    private invitationStateService: InvitationStateService,
    private confirmationGuideStore: ConfirmationGuideStore,
    private route: ActivatedRoute,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.route.queryParams
      .pipe(
        switchMap((params) => {
          this.isPreviewMode = params[PREVIEW_QUERY_PARAM] === PREVIEW_QUERY_VALUE;
          const invitationToken = typeof params[TOKEN_QUERY_PARAM] === 'string' ? params[TOKEN_QUERY_PARAM] : undefined;

          if (!invitationToken) {
            this.invitationLoadPending = false;
            if (this.welcomeAccepted) {
              this.tryShowConfirmationGuide();
            }
            return EMPTY;
          }

          this.invitationLoadPending = true;
          return this.invitationStateService.load(invitationToken).pipe(
            catchError(() => {
              this.invitationLoadPending = false;
              if (this.welcomeAccepted) {
                this.tryShowConfirmationGuide();
              }
              return EMPTY;
            }),
          );
        }),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe();

    this.modalFlowService.welcomeModalAccepted$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => {
        this.welcomeAccepted = true;
        this.tryShowConfirmationGuide();
      });

    this.invitationStateService.invitationData$
      .pipe(
        filter((data): data is InvitationInfoResponse => data !== null),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((data) => this.handleInvitation(data));
  }

  openConfirmation(): void {
    this.closeGuide();
    this.modalFlowService.requestOpenConfirmationModal();
  }

  closeGuide(): void {
    this.dismissConfirmationGuide();
  }

  private handleInvitation(data: InvitationInfoResponse): void {
    this.invitationLoadPending = false;

    const status = data.data.invitation.status;
    if (!this.isPreviewMode && shouldShowExpiredInvitationPage(status)) {
      void this.router.navigate([APP_ROUTES.expired], {
        queryParamsHandling: 'preserve',
        replaceUrl: true,
      });
      return;
    }

    if (hasResponded(status)) {
      this.dismissConfirmationGuide();
      return;
    }

    if (this.welcomeAccepted) {
      this.tryShowConfirmationGuide();
    }
  }

  private shouldShowConfirmationGuide(): boolean {
    if (this.confirmationGuideStore.hasBeenDismissed()) {
      return false;
    }

    const status = this.invitationStateService.getInvitationData()?.data.invitation.status;
    if (hasResponded(status)) {
      return false;
    }

    return !this.invitationLoadPending;
  }

  private tryShowConfirmationGuide(): void {
    if (this.shouldShowConfirmationGuide()) {
      this.showConfirmationGuide = true;
    }
  }

  private dismissConfirmationGuide(): void {
    this.showConfirmationGuide = false;
    this.confirmationGuideStore.markDismissed();
  }
}
