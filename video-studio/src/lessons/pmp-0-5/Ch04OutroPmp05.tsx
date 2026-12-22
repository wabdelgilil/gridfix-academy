import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { PmpDossierSheet } from '../../design/PmpDossierSheet';
import { PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch04OutroPmp05: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cta = spring({ frame: frame - 15, fps, config: SPRING_CRISP });

  return (
    <PmpDossierSheet
      title="ابدأ خطتك الـ 12 أسبوعاً الآن على المنصة"
      sectionTag="ACADEMY.GRIDFIX.NET"
      sheetLabel="PMP 0.5 // 04"
    >
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '32px 56px',
          gap: 32,
        }}
      >
        <div style={{ fontSize: 34, fontWeight: 900, color: PMP_THEME.ink, textAlign: 'center' }}>
          أنهيت المحطة التمهيدية! ابنِ خطتك الدراسية وابدأ المحطة 1 على أكاديمية GridFix.
        </div>
        <div
          style={{
            opacity: cta,
            transform: `scale(${0.92 + 0.08 * cta})`,
            backgroundColor: PMP_THEME.emeraldDeep,
            color: '#FFFFFF',
            padding: '26px 42px',
            display: 'flex',
            alignItems: 'center',
            gap: 28,
          }}
        >
          <span style={{ fontSize: 23, fontWeight: 800 }}>باني خطة الدراسة + المحاكي</span>
          <span
            style={{
              backgroundColor: PMP_THEME.goldBright,
              color: '#0F172A',
              padding: '12px 26px',
              fontSize: 24,
              fontWeight: 900,
              direction: 'ltr',
            }}
          >
            academy.gridfix.net
          </span>
        </div>
      </div>
    </PmpDossierSheet>
  );
};
