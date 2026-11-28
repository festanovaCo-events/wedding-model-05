import { Component } from '@angular/core';
import { MODEL_05_INFO } from '../../constants/m05-info';

@Component({
  selector: 'app-m05-closing',
  standalone: true,
  templateUrl: './m05-closing.component.html',
})
export class M05ClosingComponent {
  readonly info = MODEL_05_INFO.closing;
}
