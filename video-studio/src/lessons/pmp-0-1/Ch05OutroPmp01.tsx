import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { PmpDossierSheet } from '../../design/PmpDossierSheet';
import { PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch05OutroPmp01: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cta = spring({ frame: frame - 20, fps, config: SPRING_CRISP });

  return (
    <PmpDossierSheet
      title="ابدأ التطبيق العملي الآن على المنصة"
      sectionTag="ACADEMY.GRIDFIX.NET"
      sheetLabel="SCENE 05 / 05"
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
        <div style={{ fontSize: 36, fontWeight: 900, color: PMP_THEME.ink, textAlign: 'center' }}>
          لا تحفظ التعريفات — اختبر فهمك بالخريطة التفاعلية وكويز الدرس 0.1!
        </div>

        <div
          style={{
            opacity: cta,
            transform: `scale(${0.92 + 0.08 * cta})`,
            backgroundColor: PMP_THEME.emeraldDeep,
            color: '#FFFFFF',
            padding: '28px 44px',
            display: 'flex',
            alignItems: 'center',
            gap: 32,
          }}
        >
          <div style={{ fontSize: 24, fontWeight: 800 }}>
            كورس PMP 2026 المجاني + استوديو القوالب التفاعلية
          </div>
          <div
            style={{
              backgroundColor: PMP_THEME.goldBright,
              color: '#0F172A',
              padding: '12px 28px',
              fontSize: 26,
              fontWeight: 900,
              direction: 'ltr',
            }}
          >
            academy.gridfix.net
          </div>
        </div>
      </div>
    </PmpDossierSheet>
  );
};
