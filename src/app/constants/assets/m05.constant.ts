const ASSETS_DIR = 'assets/images/model-05';
const BEST_MAN_PHOTO = `${ASSETS_DIR}/party-best-man.jpg`;
const GROOMSMAN_PHOTO = `${ASSETS_DIR}/party-groomsman.jpg`;

export const MODEL_05_ASSETS = {
  heroPhoto: `${ASSETS_DIR}/hero.jpg`,
  galleryPhotos: [
    `${ASSETS_DIR}/gallery-1.jpg`,
    `${ASSETS_DIR}/gallery-2.jpg`,
    `${ASSETS_DIR}/gallery-3.jpg`,
    `${ASSETS_DIR}/gallery-4.jpg`,
  ],
  partyPhotos: [BEST_MAN_PHOTO, GROOMSMAN_PHOTO],
  rsvpPhoto: `${ASSETS_DIR}/rsvp.jpg`,
  closingPhoto: `${ASSETS_DIR}/closing.jpg`,
} as const;
