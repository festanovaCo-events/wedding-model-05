import { Component } from '@angular/core';
import { MODEL_05_INFO } from '../../constants/copy/m05.constant';

@Component({
  selector: 'app-m05-faq',
  standalone: true,
  templateUrl: './m05-faq.component.html',
})
export class M05FaqComponent {
  readonly info = MODEL_05_INFO.faq;

  private openedIndex: number | null = null;

  isOpen(index: number): boolean {
    return this.openedIndex === index;
  }

  toggle(index: number): void {
    this.openedIndex = this.isOpen(index) ? null : index;
  }
}
