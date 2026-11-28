import { Component } from '@angular/core';
import { MODEL_05_INFO } from '../../constants/m05-info';

@Component({
  selector: 'app-m05-gallery',
  standalone: true,
  templateUrl: './m05-gallery.component.html',
})
export class M05GalleryComponent {
  readonly info = MODEL_05_INFO.gallery;
}
