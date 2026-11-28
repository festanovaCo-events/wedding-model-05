import { Component } from '@angular/core';
import { MODEL_05_INFO } from '../../constants/m05-info';

@Component({
  selector: 'app-m05-party',
  standalone: true,
  templateUrl: './m05-party.component.html',
})
export class M05PartyComponent {
  readonly info = MODEL_05_INFO.party;
}
