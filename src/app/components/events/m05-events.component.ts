import { Component } from '@angular/core';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import Calendar03Icon from '@hugeicons/core-free-icons/Calendar03Icon';
import Time02Icon from '@hugeicons/core-free-icons/Time02Icon';
import Location01Icon from '@hugeicons/core-free-icons/Location01Icon';
import Navigation03Icon from '@hugeicons/core-free-icons/Navigation03Icon';
import { MODEL_05_INFO } from '../../constants/copy/m05.constant';
import { MODEL_05_IDENTITY } from '../../constants/identity/m05.constant';

@Component({
  selector: 'app-m05-events',
  standalone: true,
  imports: [HugeiconsIconComponent],
  templateUrl: './m05-events.component.html',
})
export class M05EventsComponent {
  readonly plan = {
    kicker: MODEL_05_INFO.plan.kicker,
    title: MODEL_05_INFO.plan.title,
    calendarCta: MODEL_05_INFO.plan.calendarCta,
    calendarUrl: MODEL_05_IDENTITY.plan.calendarUrl,
    items: MODEL_05_IDENTITY.plan.items.map((item, index) => ({
      time: item.time,
      title: MODEL_05_INFO.plan.items[index].title,
      place: item.place,
      side: item.side,
    })),
  };
  readonly venues = {
    followedBy: MODEL_05_INFO.venues.followedBy,
    items: MODEL_05_IDENTITY.venues.items.map((venue, index) => ({
      label: MODEL_05_INFO.venues.labels[index],
      place: venue.place,
      address: venue.address,
      area: venue.area,
      time: venue.time,
      mapsUrl: venue.mapsUrl,
      calendarUrl: venue.calendarUrl,
    })),
  };
  readonly actions = MODEL_05_INFO.venueActions;
  readonly CalendarIcon = Calendar03Icon;
  readonly ClockIcon = Time02Icon;
  readonly LocationIcon = Location01Icon;
  readonly DirectionsIcon = Navigation03Icon;
}
