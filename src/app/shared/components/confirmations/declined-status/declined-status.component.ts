import { Component } from '@angular/core';
import { MODEL_05_INFO } from '../../../../constants/m05-info';

@Component({
  selector: 'app-declined-status',
  standalone: true,
  templateUrl: './declined-status.component.html',
})
export class DeclinedStatusComponent {
  readonly content = MODEL_05_INFO.rsvp.responded.declined;
}
