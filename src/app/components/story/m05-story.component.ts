import { Component } from '@angular/core';
import { MODEL_05_INFO } from '../../constants/copy/m05.constant';
import { ModalComponent } from '../../shared/components/common/modal/modal.component';

@Component({
  selector: 'app-m05-story',
  standalone: true,
  imports: [ModalComponent],
  templateUrl: './m05-story.component.html',
})
export class M05StoryComponent {
  readonly info = MODEL_05_INFO.story;
  readonly firstChapter = this.info.chapters[0];

  isStoryOpen = false;

  openStory(): void {
    this.isStoryOpen = true;
  }

  closeStory(): void {
    this.isStoryOpen = false;
  }
}
