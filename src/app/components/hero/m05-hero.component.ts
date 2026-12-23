import { Component } from '@angular/core';
import { TitleCasePipe } from '@angular/common';
import { MODEL_05_ASSETS } from '../../constants/assets/m05.constant';
import { MODEL_05_INFO } from '../../constants/copy/m05.constant';
import { MODEL_05_IDENTITY } from '../../constants/identity/m05.constant';

@Component({
  selector: 'app-m05-hero',
  standalone: true,
  imports: [TitleCasePipe],
  templateUrl: './m05-hero.component.html',
})
export class M05HeroComponent {
  readonly info = MODEL_05_INFO.hero;
  readonly identity = MODEL_05_IDENTITY.hero;
  readonly assets = MODEL_05_ASSETS;
}
