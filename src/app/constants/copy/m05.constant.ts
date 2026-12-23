import { MODEL_05_IDENTITY } from '../identity/m05.constant';

export interface M05StoryChapter {
  label: string;
  title: string;
  text: string;
}

export interface M05PartyMemberCopy {
  role: string;
  bio: string;
  photoAlt: string;
}

export interface M05PartyGroupCopy {
  label: string;
  members: readonly M05PartyMemberCopy[];
}

export interface M05FaqItem {
  question: string;
  answer: string;
}

const COUPLE_PHOTO_ALT = `${MODEL_05_IDENTITY.couple.husbandName} y ${MODEL_05_IDENTITY.couple.wifeName}`;

export const MODEL_05_INFO = {
  hero: {
    invitedLabel: 'Estás invitado',
    photoAlt: COUPLE_PHOTO_ALT,
    scrollHint: 'Desliza',
  },

  invitation: {
    kicker: 'UNA INVITACIÓN',
    title: 'Bajo las estrellas',
    text: 'Desde un encuentro casual en un sendero del cañón hasta una noche bajo la cúpula del observatorio, nuestra historia siempre ha estado escrita en letras doradas. Te invitamos a celebrar con nosotros el siguiente capítulo.',
    weekdays: ['D', 'L', 'M', 'M', 'J', 'V', 'S'],
    calendarCta: 'AGREGAR AL CALENDARIO',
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
        text: `${MODEL_05_IDENTITY.couple.husbandName}, ingeniero de software que programa de lunes a viernes y recorre montañas los fines de semana, se cruzó con ${MODEL_05_IDENTITY.couple.wifeName}, documentalista, en un sendero cubierto de niebla. Ninguno imaginó que esa caminata marcaría el rumbo de sus vidas.`,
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
    photoAlt: COUPLE_PHOTO_ALT,
  },

  plan: {
    kicker: 'EL PLAN',
    title: 'Detalles de la noche',
    calendarCta: 'AGREGAR AL CALENDARIO',
    items: [
      { title: 'Ceremonia' },
      { title: 'Cóctel al atardecer' },
      { title: 'Salida del transporte' },
      { title: 'Cena de recepción' },
      { title: 'Baile bajo las estrellas' },
    ],
  },

  venues: {
    followedBy: 'SEGUIDO DE',
    labels: ['CEREMONIA', 'RECEPCIÓN'],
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
            bio: 'Compañero de universidad de Ethan y su compinche de aventuras desde hace quince años.',
            photoAlt: 'Ryan Torres, padrino principal',
          },
          {
            role: 'Padrino',
            bio: 'Colega de trabajo, amigo de la infancia y cómplice de todas las locuras del grupo.',
            photoAlt: 'Daniel Kim, padrino',
          },
        ],
      },
    ] as const satisfies readonly M05PartyGroupCopy[],
  },

  rsvp: {
    kicker: 'ÚNETE A NOSOTROS',
    title: '¿Nos acompañas?',
    text: 'Te pedimos confirmar tu asistencia antes del',
    buttonText: 'CONFIRMAR ASISTENCIA',
    photoAlt: 'Manos entrelazadas frente a la ciudad iluminada',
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
        answer: `Sí. Habrá transporte gratuito entre ambos lugares a las ${MODEL_05_IDENTITY.faq.shuttleTime}, con regreso al finalizar la noche.`,
      },
      {
        question: '¿Puedo llevar acompañante?',
        answer:
          'Los cupos están indicados en tu invitación personal. Si tienes dudas, escríbenos y con gusto te ayudamos.',
      },
    ] as const satisfies readonly M05FaqItem[],
  },

  closing: {
    photoAlt: COUPLE_PHOTO_ALT,
  },

  confirmationGuide: {
    title: 'No olvides confirmar tu asistencia',
    text: 'Tu confirmación nos ayuda a organizar todo. Solo te tomará un momento.',
    confirmButton: 'Confirmar asistencia',
    laterButton: 'Más tarde',
  },
} as const;
