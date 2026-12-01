import { Component } from '@angular/core';
import { MODEL_05_INFO } from '../../../../constants/m05-info';

@Component({
  selector: 'app-error-status',
  standalone: true,
  templateUrl: './error-status.component.html',
})
export class ErrorStatusComponent {
  readonly content = MODEL_05_INFO.rsvp.responded.error;
}
