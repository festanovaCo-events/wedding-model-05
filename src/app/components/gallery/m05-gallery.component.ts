import { Component } from '@angular/core';
import { MODEL_05_ASSETS } from '../../constants/assets/m05.constant';
import { MODEL_05_INFO } from '../../constants/copy/m05.constant';

@Component({
  selector: 'app-m05-gallery',
  standalone: true,
  templateUrl: './m05-gallery.component.html',
})
export class M05GalleryComponent {
  readonly info = MODEL_05_INFO.gallery;
  readonly photos = MODEL_05_ASSETS.galleryPhotos;
}
