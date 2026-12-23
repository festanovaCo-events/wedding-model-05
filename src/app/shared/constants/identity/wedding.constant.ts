import { ACTIVE_THEME } from '../../themes/active-theme';
import {
  buildGoogleCalendarUrl,
  formatBannerDate,
  formatModelDate,
  formatLongDate,
  toGoogleCalendarStamp,
} from '../../utils/wedding-datetime';

const HUSBAND_NAME = 'Ethan';
const WIFE_NAME = 'Olivia';
const HASHTAG = `#${HUSBAND_NAME}Y${WIFE_NAME}`;
const CALENDAR_DETAILS = 'Te esperamos en este momento especial.';

const CEREMONY_START = '2027-08-18T17:30:00-05:00';
const CEREMONY_END = '2027-08-18T18:15:00-05:00';
const COCKTAIL_START = '2027-08-18T18:15:00-05:00';
const SHUTTLE_START = '2027-08-18T19:00:00-05:00';
const RECEPTION_START = '2027-08-18T19:30:00-05:00';
const RECEPTION_END = '2027-08-19T01:00:00-05:00';
const DANCING_START = '2027-08-18T22:00:00-05:00';
const CONFIRMATION_DEADLINE = '2027-08-01T23:59:59-05:00';

const CEREMONY_PLACE = 'Mirador del Observatorio';
const CEREMONY_AREA = 'Terraza Oeste';
const CEREMONY_ADDRESS = 'Carrera 00 # 00-00, Bogotá';
const RECEPTION_PLACE = 'Gran Hotel Estelar';
const RECEPTION_AREA = 'Salón Estelar';
const RECEPTION_ADDRESS = 'Calle 00 # 00-00, Bogotá';

const ASSETS_DIR = 'assets/images/model-05';

/** Entrada: 'letter' abre una carta al hacer clic; 'heart' usa el loader del corazón. */
export type EntranceAnimation = 'heart' | 'letter';

function entranceAnimation(): EntranceAnimation {
  return 'letter';
}

function calendarUrl(title: string, startsAt: string, endsAt: string, location: string): string {
  return buildGoogleCalendarUrl({
    title: `Boda de ${HUSBAND_NAME} y ${WIFE_NAME} (${title})`,
    startsAt,
    endsAt,
    location,
    details: CALENDAR_DETAILS,
  });
}

function mapsSearchUrl(place: string, address: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${place}, ${address}`)}`;
}

export const WEDDING_INFO = {
  entrance: entranceAnimation(),
  entranceHints: {
    open: 'La música de fondo es parte de la experiencia',
    preparing: 'Preparando tu invitación',
    openInvitation: 'Toca para abrir',
  },

  couple: {
    husbandName: HUSBAND_NAME,
    wifeName: WIFE_NAME,
    fullName: `${HUSBAND_NAME} & ${WIFE_NAME}`,
    hashtag: HASHTAG,
  },

  confirmation: {
    deadline: CONFIRMATION_DEADLINE,
    deadlineLabel: formatLongDate(CONFIRMATION_DEADLINE),
  },

  dates: {
    bannerDate: formatBannerDate(CEREMONY_START),
    weddingDate: CEREMONY_START,
    parts: formatModelDate(CEREMONY_START),
    cocktailStart: COCKTAIL_START,
    shuttleStart: SHUTTLE_START,
    dancingStart: DANCING_START,
  },

  events: {
    ceremony: {
      place: CEREMONY_PLACE,
      area: CEREMONY_AREA,
      address: CEREMONY_ADDRESS,
      startsAt: CEREMONY_START,
      endsAt: CEREMONY_END,
      mapsUrl: mapsSearchUrl(CEREMONY_PLACE, CEREMONY_ADDRESS),
      calendarUrl: calendarUrl(
        'Ceremonia',
        CEREMONY_START,
        CEREMONY_END,
        `${CEREMONY_PLACE}, ${CEREMONY_ADDRESS}`,
      ),
    },
    reception: {
      place: RECEPTION_PLACE,
      area: RECEPTION_AREA,
      address: RECEPTION_ADDRESS,
      startsAt: RECEPTION_START,
      endsAt: RECEPTION_END,
      mapsUrl: mapsSearchUrl(RECEPTION_PLACE, RECEPTION_ADDRESS),
      calendarUrl: calendarUrl(
        'Recepción',
        RECEPTION_START,
        RECEPTION_END,
        `${RECEPTION_PLACE}, ${RECEPTION_ADDRESS}`,
      ),
    },
  },

  music: {
    url: ACTIVE_THEME.assets.music,
    volume: 0.3,
    loop: true,
  },

  assets: {
    bannerImage: ACTIVE_THEME.assets.bannerImage,
    decoration: ACTIVE_THEME.assets.decoration,
    heroPhoto: `${ASSETS_DIR}/hero.jpg`,
    galleryPhotos: [
      `${ASSETS_DIR}/gallery-1.jpg`,
      `${ASSETS_DIR}/gallery-2.jpg`,
      `${ASSETS_DIR}/gallery-3.jpg`,
      `${ASSETS_DIR}/gallery-4.jpg`,
    ],
    bestManPhoto: `${ASSETS_DIR}/party-best-man.jpg`,
    groomsmanPhoto: `${ASSETS_DIR}/party-groomsman.jpg`,
    rsvpPhoto: `${ASSETS_DIR}/rsvp.jpg`,
    closingPhoto: `${ASSETS_DIR}/closing.jpg`,
  },

  animations: ACTIVE_THEME.animations,
};
