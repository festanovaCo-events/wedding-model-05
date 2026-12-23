import { WEDDING_INFO } from '../../shared/constants/identity/wedding.constant';
import { formatModelTime } from '../../shared/utils/wedding-datetime';

export type M05TimelineSide = 'left' | 'right';

export interface M05TimelineItem {
  time: string;
  place: string;
  side: M05TimelineSide;
}

export interface M05Venue {
  place: string;
  address: string;
  area: string;
  time: string;
  mapsUrl: string;
  calendarUrl: string;
}

const { couple, dates, events, confirmation } = WEDDING_INFO;

export const MODEL_05_IDENTITY = {
  couple: {
    husbandName: couple.husbandName,
    wifeName: couple.wifeName,
    fullName: couple.fullName,
    hashtag: couple.hashtag,
  },

  hero: {
    month: dates.parts.month,
    day: dates.parts.day,
    year: dates.parts.year,
    husbandName: couple.husbandName,
    wifeName: couple.wifeName,
    venue: events.ceremony.place,
  },

  invitation: {
    targetDate: dates.weddingDate,
    calendarUrl: events.ceremony.calendarUrl,
  },

  plan: {
    calendarUrl: events.ceremony.calendarUrl,
    items: [
      {
        time: formatModelTime(events.ceremony.startsAt),
        place: `${events.ceremony.area}, ${events.ceremony.place}`,
        side: 'left',
      },
      {
        time: formatModelTime(dates.cocktailStart),
        place: 'Jardín del Observatorio',
        side: 'right',
      },
      {
        time: formatModelTime(dates.shuttleStart),
        place: `Hacia el ${events.reception.place}`,
        side: 'left',
      },
      {
        time: formatModelTime(events.reception.startsAt),
        place: events.reception.area,
        side: 'right',
      },
      {
        time: formatModelTime(dates.dancingStart),
        place: 'Hasta tarde, terraza del hotel',
        side: 'left',
      },
    ] as const satisfies readonly M05TimelineItem[],
  },

  venues: {
    items: [
      {
        place: events.ceremony.place,
        address: events.ceremony.address,
        area: events.ceremony.area,
        time: formatModelTime(events.ceremony.startsAt),
        mapsUrl: events.ceremony.mapsUrl,
        calendarUrl: events.ceremony.calendarUrl,
      },
      {
        place: events.reception.place,
        address: events.reception.address,
        area: events.reception.area,
        time: formatModelTime(events.reception.startsAt),
        mapsUrl: events.reception.mapsUrl,
        calendarUrl: events.reception.calendarUrl,
      },
    ] as const satisfies readonly M05Venue[],
  },

  party: {
    groups: [
      {
        members: [{ name: 'Ryan Torres' }, { name: 'Daniel Kim' }],
      },
    ],
  },

  rsvp: {
    deadline: confirmation.deadlineLabel,
  },

  faq: {
    shuttleTime: formatModelTime(dates.shuttleStart),
  },

  closing: {
    names: couple.fullName,
    hashtag: couple.hashtag,
  },
} as const;
