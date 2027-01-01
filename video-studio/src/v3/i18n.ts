import React from 'react';
import { IBM_ARABIC, IBM_MONO } from '../design/tokens';
import type { Localized, VideoLang } from './types';

export const BRAND_COPY = {
  academyName: {
    ar: 'أكاديمية GridFix الهندسية',
    en: 'GridFix Engineering Academy',
  },
  platformUrl: 'academy.gridfix.net',
} as const;

export function t<T>(lang: VideoLang, value: Localized<T>): T {
  if (lang === 'en' && value.en !== undefined) {
    return value.en;
  }
  return value.ar;
}

export function dirOf(lang: VideoLang): 'rtl' | 'ltr' {
  return lang === 'ar' ? 'rtl' : 'ltr';
}

export function fontOf(_lang: VideoLang, mono = false): string {
  if (mono) return IBM_MONO;
  return IBM_ARABIC;
}

export function svgTextStyle(lang: VideoLang): React.CSSProperties {
  return lang === 'ar'
    ? { direction: 'rtl', unicodeBidi: 'plaintext' }
    : { direction: 'ltr', unicodeBidi: 'plaintext' };
}

interface SvgBiTextProps extends React.SVGProps<SVGTextElement> {
  lang: VideoLang;
  mono?: boolean;
  children: React.ReactNode;
}

/**
 * SVG text wrapper that preserves Arabic punctuation order inside LTR coordinate systems
 * while mapping geometric textAnchor ('start' = left edge, 'end' = right edge) consistently
 * across both Arabic (RTL) and English (LTR) in Chromium/Remotion SVG rendering.
 */
export const SvgBiText: React.FC<SvgBiTextProps> = ({
  lang,
  mono = false,
  textAnchor,
  style,
  children,
  ...rest
}) => {
  const isRtlText = !mono && lang === 'ar';
  const mappedAnchor = isRtlText
    ? textAnchor === 'end'
      ? 'start'
      : textAnchor === 'start'
        ? 'end'
        : textAnchor
    : textAnchor;

  return React.createElement(
    'text',
    {
      fontFamily: fontOf(lang, mono),
      textAnchor: mappedAnchor,
      style: { ...svgTextStyle(mono ? 'en' : lang), ...style },
      ...rest,
    },
    children,
  );
};
