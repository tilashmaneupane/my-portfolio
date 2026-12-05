import { loadFont as loadSpaceGrotesk } from '@remotion/google-fonts/SpaceGrotesk';
import { loadFont as loadInter } from '@remotion/google-fonts/Inter';
import { loadFont as loadJetBrainsMono } from '@remotion/google-fonts/JetBrainsMono';

const spaceGrotesk = loadSpaceGrotesk('normal', {
  weights: ['500', '600', '700'],
  subsets: ['latin'],
});

const inter = loadInter('normal', {
  weights: ['400', '500', '600', '700'],
  subsets: ['latin'],
});

const jetBrainsMono = loadJetBrainsMono('normal', {
  weights: ['400', '500', '600', '700'],
  subsets: ['latin'],
});

export const FONTS = {
  display: spaceGrotesk.fontFamily,
  body: inter.fontFamily,
  mono: jetBrainsMono.fontFamily,
} as const;

export const COLORS = {
  canvas: '#07070A',
  surface: '#111115',
  surfaceElevated: '#18181D',
  primary: '#DC2626',
  primaryBright: '#EF4444',
  primarySoft: '#F87171',
  accentCyan: '#38BDF8',
  accentEmerald: '#34D399',
  textPrimary: '#FAFAFA',
  textSecondary: '#A1A1AA',
  textMuted: '#71717A',
  borderSubtle: 'rgba(255, 255, 255, 0.1)',
  borderGlow: 'rgba(239, 68, 68, 0.45)',
} as const;
