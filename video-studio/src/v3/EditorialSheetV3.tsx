import React from 'react';
import { AbsoluteFill } from 'remotion';
import { EDITORIAL, IBM_MONO } from '../design/tokens';
import { BRAND_COPY, dirOf, fontOf, t } from './i18n';
import type { Localized, VideoLang } from './types';

interface EditorialSheetV3Props {
  lang?: VideoLang;
  courseCode: string;
  chapterTitle: Localized | string;
  figureCode: string;
  sheetLabel: string;
  referenceNote: string;
  children: React.ReactNode;
}

export const EditorialSheetV3: React.FC<EditorialSheetV3Props> = ({
  lang = 'ar',
  courseCode,
  chapterTitle,
  figureCode,
  sheetLabel,
  referenceNote,
  children,
}) => {
  const titleText = typeof chapterTitle === 'string' ? chapterTitle : t(lang, chapterTitle);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: EDITORIAL.paper,
        color: EDITORIAL.ink,
        fontFamily: fontOf(lang),
        direction: dirOf(lang),
        backgroundImage: `
          linear-gradient(to right, ${EDITORIAL.grid} 1px, transparent 1px),
          linear-gradient(to bottom, ${EDITORIAL.grid} 1px, transparent 1px)
        `,
        backgroundSize: '48px 48px',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 28,
          border: `1.5px solid ${EDITORIAL.rule}`,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          backgroundColor: 'rgba(247, 245, 240, 0.45)',
        }}
      >
        <div
          style={{
            height: 60,
            borderBottom: `1.5px solid ${EDITORIAL.rule}`,
            backgroundColor: EDITORIAL.surface,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 24px',
            flexShrink: 0,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, minWidth: 0 }}>
            <div
              style={{
                width: 13,
                height: 13,
                backgroundColor: EDITORIAL.brandBlue,
                flexShrink: 0,
              }}
            />
            <span style={{ fontSize: 18, fontWeight: 700, whiteSpace: 'nowrap' }}>
              {t(lang, BRAND_COPY.academyName)}
            </span>
            <span style={{ color: EDITORIAL.rule }}>|</span>
            <span
              style={{
                fontFamily: IBM_MONO,
                fontSize: 15,
                fontWeight: 700,
                color: EDITORIAL.brandBlue,
                whiteSpace: 'nowrap',
              }}
            >
              {courseCode}
            </span>
            <span style={{ color: EDITORIAL.rule }}>|</span>
            <span
              style={{
                fontSize: 17,
                fontWeight: 600,
                color: EDITORIAL.inkMuted,
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {titleText}
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 18,
              fontFamily: IBM_MONO,
              fontSize: 14,
              fontWeight: 700,
              color: EDITORIAL.inkMuted,
              direction: 'ltr',
              flexShrink: 0,
            }}
          >
            <span>{figureCode}</span>
            <span>{referenceNote}</span>
            <span style={{ color: EDITORIAL.brandBlue }}>{sheetLabel}</span>
          </div>
        </div>

        <div style={{ flex: 1, display: 'flex', minHeight: 0, position: 'relative', overflow: 'hidden' }}>
          {children}
        </div>
      </div>
    </AbsoluteFill>
  );
};
