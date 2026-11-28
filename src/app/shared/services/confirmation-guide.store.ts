import { Injectable } from '@angular/core';
import { STORAGE_KEYS } from '../constants/storage-keys';

@Injectable({ providedIn: 'root' })
export class ConfirmationGuideStore {
  hasBeenDismissed(): boolean {
    return localStorage.getItem(STORAGE_KEYS.confirmationGuideShown) === 'true';
  }

  markDismissed(): void {
    localStorage.setItem(STORAGE_KEYS.confirmationGuideShown, 'true');
  }
}
