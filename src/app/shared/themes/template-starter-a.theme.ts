import { BASE_THEME_ANIMATIONS, BASE_THEME_ASSETS } from './theme-assets';
import { WeddingTheme } from './theme.types';

export const TEMPLATE_STARTER_A: WeddingTheme = {
  name: 'starter-a',
  displayName: 'Noche Estrellada',
  palette: {
    primary: '#1E1B4B',
    primaryDark: '#14122F',
    primarySoft: '#3B3875',
    primaryLight: '#E6DDC4',
    coupleSeparatorText: '#C9A45C',
    cardHeading: '#8A6A2E',
    accent: '#C9A45C',
    heading: '#1E1B4B',
    text: '#2A2750',
    surface: '#F6F1E6',
    surfaceAlt: '#ECE5D3',
    muted: '#6F6C8C',
    overlay: 'rgba(20, 18, 47, 0.70)',
    success: '#1E1B4B',
    info: '#3B3875',
    border: '#D8CFB8',
  },
  assets: BASE_THEME_ASSETS,
  animations: BASE_THEME_ANIMATIONS,
};
