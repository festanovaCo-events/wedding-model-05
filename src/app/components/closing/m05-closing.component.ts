import { Component } from '@angular/core';
import { MODEL_05_ASSETS } from '../../constants/assets/m05.constant';
import { MODEL_05_INFO } from '../../constants/copy/m05.constant';
import { MODEL_05_IDENTITY } from '../../constants/identity/m05.constant';

@Component({
  selector: 'app-m05-closing',
  standalone: true,
  templateUrl: './m05-closing.component.html',
})
export class M05ClosingComponent {
  readonly info = MODEL_05_INFO.closing;
  readonly identity = MODEL_05_IDENTITY.closing;
  readonly assets = MODEL_05_ASSETS;
}
