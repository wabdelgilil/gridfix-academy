import { loadFont as loadCairo } from '@remotion/google-fonts/Cairo';
import { loadFont as loadJetBrainsMono } from '@remotion/google-fonts/JetBrainsMono';

export const { fontFamily: ARABIC_FONT } = loadCairo('normal', {
  weights: ['400', '600', '700', '800', '900'],
  subsets: ['arabic', 'latin'],
});

export const { fontFamily: MONO_FONT } = loadJetBrainsMono('normal', {
  weights: ['500', '700'],
  subsets: ['latin'],
});

export const THEME = {
  bgGradient:
    'radial-gradient(circle at 50% 25%, #1e293b 0%, #0f172a 60%, #020617 100%)',
  accent: '#38bdf8',
  accentGlow: 'rgba(56, 189, 248, 0.45)',
  accentSoft: 'rgba(56, 189, 248, 0.14)',
  emerald: '#10b981',
  emeraldGlow: 'rgba(16, 185, 129, 0.45)',
  emeraldSoft: 'rgba(16, 185, 129, 0.14)',
  danger: '#f43f5e',
  dangerGlow: 'rgba(244, 63, 94, 0.45)',
  dangerSoft: 'rgba(244, 63, 94, 0.14)',
  amber: '#f59e0b',
  amberSoft: 'rgba(245, 158, 11, 0.14)',
  surface: 'rgba(15, 23, 42, 0.72)',
  surfaceBorder: 'rgba(148, 163, 184, 0.22)',
  textPrimary: '#f8fafc',
  textSecondary: '#cbd5e1',
  textMuted: '#94a3b8',
} as const;

export const SPRING_SNAPPY = {
  damping: 16,
  stiffness: 140,
  mass: 0.8,
} as const;

export const SPRING_SMOOTH = {
  damping: 22,
  stiffness: 95,
  mass: 1,
} as const;
