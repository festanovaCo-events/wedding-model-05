import { Component } from '@angular/core';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import {
  Calendar03Icon,
  Time02Icon,
  Location01Icon,
  Navigation03Icon,
} from '@hugeicons/core-free-icons';
import { MODEL_05_INFO } from '../../constants/m05-info';

@Component({
  selector: 'app-m05-events',
  standalone: true,
  imports: [HugeiconsIconComponent],
  templateUrl: './m05-events.component.html',
})
export class M05EventsComponent {
  readonly plan = MODEL_05_INFO.plan;
  readonly venues = MODEL_05_INFO.venues;
  readonly actions = MODEL_05_INFO.venueActions;
  readonly CalendarIcon = Calendar03Icon;
  readonly ClockIcon = Time02Icon;
  readonly LocationIcon = Location01Icon;
  readonly DirectionsIcon = Navigation03Icon;
}
