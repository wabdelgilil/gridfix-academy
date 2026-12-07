import React from 'react';
import { AbsoluteFill } from 'remotion';
import { EDITORIAL, IBM_ARABIC, IBM_MONO } from './tokens';

interface EditorialSheetProps {
  courseCode: string;
  chapterTitle: string;
  figureCode: string;
  sheetLabel: string;
  referenceNote?: string;
  children: React.ReactNode;
}

export const EditorialSheet: React.FC<EditorialSheetProps> = ({
  courseCode,
  chapterTitle,
  figureCode,
  sheetLabel,
  referenceNote = 'SMRP PILLAR 3 • NOWLAN & HEAP (1978)',
  children,
}) => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: EDITORIAL.paper,
        color: EDITORIAL.ink,
        fontFamily: IBM_ARABIC,
        direction: 'rtl',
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
          inset: 30,
          border: `1.5px solid ${EDITORIAL.rule}`,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Architectural Sheet Title Block */}
        <div
          style={{
            height: 62,
            borderBottom: `1.5px solid ${EDITORIAL.rule}`,
            backgroundColor: EDITORIAL.surface,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 26px',
            flexShrink: 0,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{ width: 13, height: 13, backgroundColor: EDITORIAL.brandBlue }} />
            <span style={{ fontSize: 19, fontWeight: 700 }}>أكاديمية GridFix الهندسية</span>
            <span style={{ color: EDITORIAL.rule }}>|</span>
            <span
              style={{
                fontFamily: IBM_MONO,
                fontSize: 15,
                fontWeight: 700,
                color: EDITORIAL.brandBlue,
              }}
            >
              {courseCode}
            </span>
            <span style={{ color: EDITORIAL.rule }}>|</span>
            <span style={{ fontSize: 17, fontWeight: 600, color: EDITORIAL.inkMuted }}>
              {chapterTitle}
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 20,
              fontFamily: IBM_MONO,
              fontSize: 14,
              fontWeight: 700,
              color: EDITORIAL.inkMuted,
              direction: 'ltr',
            }}
          >
            <span>{figureCode}</span>
            <span>{referenceNote}</span>
            <span style={{ color: EDITORIAL.brandBlue }}>{sheetLabel}</span>
          </div>
        </div>

        {/* Main Content Canvas */}
        <div style={{ flex: 1, display: 'flex', minHeight: 0, position: 'relative' }}>
          {children}
        </div>
      </div>
    </AbsoluteFill>
  );
};
