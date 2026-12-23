import { WEDDING_INFO } from '../shared/constants/identity/wedding.constant';
import { formatModelTime } from '../shared/utils/wedding-datetime';

export type M05TimelineSide = 'left' | 'right';

export interface M05TimelineItem {
  startsAt: string;
  title: string;
  place: string;
  side: M05TimelineSide;
}

export interface M05Venue {
  label: string;
  place: string;
  address: string;
  area: string;
  time: string;
  mapsUrl: string;
  calendarUrl: string;
}

export interface M05StoryChapter {
  label: string;
  title: string;
  text: string;
}

export interface M05PartyMember {
  role: string;
  name: string;
  bio: string;
  photo: string;
  photoAlt: string;
}

export interface M05PartyGroup {
  label: string;
  members: readonly M05PartyMember[];
}

export interface M05FaqItem {
  question: string;
  answer: string;
}

const { couple, dates, events, assets, confirmation } = WEDDING_INFO;

const COUPLE_PHOTO_ALT = `${couple.husbandName} y ${couple.wifeName}`;

const TIMELINE_ITEMS = [
  {
    startsAt: events.ceremony.startsAt,
    title: 'Ceremonia',
    place: `${events.ceremony.area}, ${events.ceremony.place}`,
    side: 'left',
  },
  {
    startsAt: dates.cocktailStart,
    title: 'Cóctel al atardecer',
    place: 'Jardín del Observatorio',
    side: 'right',
  },
  {
    startsAt: dates.shuttleStart,
    title: 'Salida del transporte',
    place: `Hacia el ${events.reception.place}`,
    side: 'left',
  },
  {
    startsAt: events.reception.startsAt,
    title: 'Cena de recepción',
    place: events.reception.area,
    side: 'right',
  },
  {
    startsAt: dates.dancingStart,
    title: 'Baile bajo las estrellas',
    place: 'Hasta tarde, terraza del hotel',
    side: 'left',
  },
] as const satisfies readonly M05TimelineItem[];

export const MODEL_05_INFO = {
  hero: {
    invitedLabel: 'Estás invitado',
    month: dates.parts.month,
    day: dates.parts.day,
    year: dates.parts.year,
    husbandName: couple.husbandName,
    wifeName: couple.wifeName,
    venue: events.ceremony.place,
    photo: assets.heroPhoto,
    photoAlt: COUPLE_PHOTO_ALT,
    scrollHint: 'Desliza',
  },

  invitation: {
    kicker: 'UNA INVITACIÓN',
    title: 'Bajo las estrellas',
    text: 'Desde un encuentro casual en un sendero del cañón hasta una noche bajo la cúpula del observatorio, nuestra historia siempre ha estado escrita en letras doradas. Te invitamos a celebrar con nosotros el siguiente capítulo.',
    weekdays: ['D', 'L', 'M', 'M', 'J', 'V', 'S'],
    targetDate: dates.weddingDate,
    calendarCta: 'AGREGAR AL CALENDARIO',
    calendarUrl: events.ceremony.calendarUrl,
    countdown: {
      remainingSuffix: 'días para el gran día',
      labels: {
        days: 'días',
        hours: 'horas',
        minutes: 'min',
        seconds: 'seg',
      },
    },
  },

  story: {
    kicker: 'NUESTRO CAMINO',
    title: 'Cómo empezó todo',
    intro:
      'Dicen que es el destino, pero nosotros sabemos que fue el mejor accidente de nuestras vidas. Aquí tienes un vistazo a nuestro camino.',
    cta: 'NUESTRA HISTORIA',
    closeLabel: 'Cerrar',
    modalTitle: 'Nuestra historia',
    chapters: [
      {
        label: 'CAPÍTULO 01',
        title: 'Desconocidos en el sendero',
        text: `${couple.husbandName}, ingeniero de software que programa de lunes a viernes y recorre montañas los fines de semana, se cruzó con ${couple.wifeName}, documentalista, en un sendero cubierto de niebla. Ninguno imaginó que esa caminata marcaría el rumbo de sus vidas.`,
      },
      {
        label: 'CAPÍTULO 02',
        title: 'Un café que se alargó',
        text: 'Lo que iba a ser un café de diez minutos terminó en una conversación de cuatro horas. Entre historias, risas y planes improvisados, supieron que querían seguir descubriendo juntos.',
      },
      {
        label: 'CAPÍTULO 03',
        title: 'La pregunta bajo las estrellas',
        text: 'Una noche, frente a toda la ciudad iluminada, llegó la pregunta que lo cambió todo. La respuesta fue sí, y ahora queremos celebrarlo contigo.',
      },
    ] as const satisfies readonly M05StoryChapter[],
  },

  gallery: {
    ariaLabel: 'Galería de fotos de la pareja',
    photos: assets.galleryPhotos,
    photoAlt: COUPLE_PHOTO_ALT,
  },

  plan: {
    kicker: 'EL PLAN',
    title: 'Detalles de la noche',
    calendarCta: 'AGREGAR AL CALENDARIO',
    calendarUrl: events.ceremony.calendarUrl,
    items: TIMELINE_ITEMS.map((item) => ({
      time: formatModelTime(item.startsAt),
      title: item.title,
      place: item.place,
      side: item.side,
    })),
  },

  venues: {
    followedBy: 'SEGUIDO DE',
    items: [
      {
        label: 'CEREMONIA',
        place: events.ceremony.place,
        address: events.ceremony.address,
        area: events.ceremony.area,
        time: formatModelTime(events.ceremony.startsAt),
        mapsUrl: events.ceremony.mapsUrl,
        calendarUrl: events.ceremony.calendarUrl,
      },
      {
        label: 'RECEPCIÓN',
        place: events.reception.place,
        address: events.reception.address,
        area: events.reception.area,
        time: formatModelTime(events.reception.startsAt),
        mapsUrl: events.reception.mapsUrl,
        calendarUrl: events.reception.calendarUrl,
      },
    ] as const satisfies readonly M05Venue[],
  },

  venueActions: {
    directions: 'CÓMO LLEGAR',
    calendar: 'AGREGAR AL CALENDARIO',
  },

  party: {
    kicker: 'NUESTRA GENTE FAVORITA',
    title: 'El cortejo nupcial',
    text: 'No podríamos haber llegado hasta aquí sin el cariño y el apoyo de nuestros amigos más cercanos. Conoce a quienes estarán a nuestro lado.',
    groups: [
      {
        label: 'PADRINOS',
        members: [
          {
            role: 'Padrino principal',
            name: 'Ryan Torres',
            bio: 'Compañero de universidad de Ethan y su compinche de aventuras desde hace quince años.',
            photo: assets.bestManPhoto,
            photoAlt: 'Ryan Torres, padrino principal',
          },
          {
            role: 'Padrino',
            name: 'Daniel Kim',
            bio: 'Colega de trabajo, amigo de la infancia y cómplice de todas las locuras del grupo.',
            photo: assets.groomsmanPhoto,
            photoAlt: 'Daniel Kim, padrino',
          },
        ],
      },
    ] as const satisfies readonly M05PartyGroup[],
  },

  rsvp: {
    kicker: 'ÚNETE A NOSOTROS',
    title: '¿Nos acompañas?',
    text: 'Te pedimos confirmar tu asistencia antes del',
    deadline: confirmation.deadlineLabel,
    buttonText: 'CONFIRMAR ASISTENCIA',
    photo: assets.rsvpPhoto,
    photoAlt: 'Manos entrelazadas frente a la ciudad iluminada',
    responded: {
      confirmed: {
        kicker: 'GRACIAS',
        title: 'Ya confirmaste tu asistencia',
        text: 'Estamos emocionados de celebrar contigo este día especial.',
        guestsLabel: 'Invitados confirmados',
      },
      declined: {
        kicker: 'RESPUESTA RECIBIDA',
        title: 'Has confirmado que no asistirás',
        text: 'Lamentamos que no puedas acompañarnos. ¡Esperamos verte en otra ocasión especial!',
      },
      error: {
        kicker: 'AVISO',
        title: 'Algo salió mal',
        text: 'No pudimos cargar tu información de invitación en este momento.',
        hint: 'Intenta recargar la página o contacta al organizador del evento.',
      },
    },
  },

  faq: {
    ariaLabel: 'Preguntas frecuentes',
    items: [
      {
        question: '¿Qué debo vestir?',
        answer:
          'Etiqueta formal. Los tonos azul noche, vino, dorado y plata combinan con la velada; te sugerimos evitar el blanco.',
      },
      {
        question: '¿Habrá transporte entre los lugares?',
        answer: `Sí. Habrá transporte gratuito entre ambos lugares a las ${formatModelTime(dates.shuttleStart)}, con regreso al finalizar la noche.`,
      },
      {
        question: '¿Puedo llevar acompañante?',
        answer:
          'Los cupos están indicados en tu invitación personal. Si tienes dudas, escríbenos y con gusto te ayudamos.',
      },
    ] as const satisfies readonly M05FaqItem[],
  },

  closing: {
    photo: assets.closingPhoto,
    photoAlt: COUPLE_PHOTO_ALT,
    names: couple.fullName,
    hashtag: couple.hashtag,
  },

  confirmationGuide: {
    title: 'No olvides confirmar tu asistencia',
    text: 'Tu confirmación nos ayuda a organizar todo. Solo te tomará un momento.',
    confirmButton: 'Confirmar asistencia',
    laterButton: 'Más tarde',
  },
};
