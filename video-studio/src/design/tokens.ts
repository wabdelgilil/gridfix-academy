import { loadFont as loadIbmArabic } from '@remotion/google-fonts/IBMPlexSansArabic';
import { loadFont as loadIbmMono } from '@remotion/google-fonts/IBMPlexMono';

export const { fontFamily: IBM_ARABIC } = loadIbmArabic('normal', {
  weights: ['400', '500', '600', '700'],
  subsets: ['arabic', 'latin'],
});

export const { fontFamily: IBM_MONO } = loadIbmMono('normal', {
  weights: ['500', '700'],
  subsets: ['latin'],
});

export const EDITORIAL = {
  paper: '#EFECE4',
  surface: '#E6E2D8',
  grid: 'rgba(15, 23, 42, 0.055)',
  ink: '#0F172A',
  inkMuted: '#475569',
  rule: 'rgba(15, 23, 42, 0.18)',
  brandBlue: '#1482DB',
  brandBlueSoft: 'rgba(20, 130, 219, 0.1)',
  redline: '#D9480F',
  redlineSoft: 'rgba(217, 72, 15, 0.09)',
  emerald: '#15803D',
  emeraldSoft: 'rgba(21, 128, 61, 0.1)',
  amber: '#B45309',
} as const;

export const SCADA = {
  bg: '#111317',
  panel: '#171A21',
  recess: '#0C0E12',
  grid: 'rgba(226, 232, 240, 0.055)',
  border: '#2A303C',
  text: '#F1F5F9',
  muted: '#94A3B8',
  brandBlue: '#1482DB',
  amber: '#EAB308',
  emerald: '#16A34A',
  red: '#DC2626',
} as const;

export const SPRING_CRISP = {
  damping: 22,
  stiffness: 130,
  mass: 0.9,
} as const;

export const PMP_THEME = {
  ivory: '#F7F5EF',
  ivoryPanel: '#EDE9DF',
  ivoryGrid: 'rgba(6, 78, 59, 0.05)',
  ink: '#0F172A',
  inkMuted: '#475569',
  emeraldDeep: '#064E3B',
  emerald: '#10B981',
  emeraldSoft: 'rgba(16, 185, 129, 0.14)',
  gold: '#D97706',
  goldBright: '#F59E0B',
  goldSoft: 'rgba(245, 158, 11, 0.14)',
  warRoomBg: '#0B1320',
  warRoomPanel: '#111C2E',
  warRoomBorder: '#233554',
  warRoomText: '#F8FAFC',
  warRoomMuted: '#94A3B8',
  crimson: '#EF4444',
  crimsonSoft: 'rgba(239, 68, 68, 0.14)',
} as const;
