import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter } from '../../design/CartoonStudio';
import { EditorialSheet } from '../../design/EditorialSheet';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch02QualitativeVsEmv: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const bar1 = spring({ frame: frame - 12, fps, config: SPRING_CRISP });
  const bar2 = spring({ frame: frame - 42, fps, config: SPRING_CRISP });
  const h1 = interpolate(bar1, [0, 1], [0, 230]);
  const h2 = interpolate(bar2, [0, 1], [0, 140]);

  return (
    <EditorialSheet
      courseCode="PMP 2026"
      chapterTitle="التحليل النوعي مقابل الكمي: معادلة EMV بالأرقام"
      figureCode="FIG 6.1 // EMV = P × I"
      sheetLabel="PMP 6.1 // 02 / 03"
      referenceNote="PMBOK 8TH EDITION • ECO 2026"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          {/* Formula Banner */}
          <rect x={280} y={24} width={640} height={54} rx={12} fill="#0F172A" />
          <text x={600} y={58} textAnchor="middle" fill={PMP_THEME.gold} fontSize={22} fontWeight={900} fontFamily={IBM_MONO}>
            EMV = Probability × Impact
          </text>

          {/* Chart Axes */}
          <line x1={380} y1={355} x2={980} y2={355} stroke="#334155" strokeWidth={3} />
          <line x1={380} y1={105} x2={380} y2={355} stroke="#334155" strokeWidth={3} />

          {/* Bar 1: Do Nothing (0.30 * 60,000 = 18,000) */}
          <rect x={470} y={355 - h1} width={130} height={h1} rx={8} fill="#DC2626" />
          <text x={535} y={345 - h1} textAnchor="middle" fill="#991B1B" fontSize={20} fontWeight={900} fontFamily={IBM_MONO} opacity={bar1}>
            $18,000
          </text>
          <text x={535} y={385} textAnchor="middle" fill="#0F172A" fontSize={15} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            بدون بديل (30% × 60k$)
          </text>

          {/* Bar 2: Local Backup ($8k + 0.05 * 60k = $11,000) */}
          <rect x={730} y={355 - h2} width={130} height={h2} rx={8} fill={PMP_THEME.emerald} />
          <text x={795} y={345 - h2} textAnchor="middle" fill="#065F46" fontSize={20} fontWeight={900} fontFamily={IBM_MONO} opacity={bar2}>
            $11,000
          </text>
          <text x={795} y={385} textAnchor="middle" fill="#0F172A" fontSize={15} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            بديل محلي (8k$ + 3k$ متبقٍ)
          </text>

          {/* Savings Callout */}
          <g opacity={bar2}>
            <rect x={920} y={180} width={220} height={74} rx={12} fill="#ECFDF5" stroke={PMP_THEME.emerald} strokeWidth={2.5} />
            <text x={1030} y={212} textAnchor="middle" fill="#065F46" fontSize={16} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              صافي الوفر المتوقع:
            </text>
            <text x={1030} y={239} textAnchor="middle" fill={PMP_THEME.emerald} fontSize={22} fontWeight={900} fontFamily={IBM_MONO}>
              +$7,000
            </text>
          </g>

          {/* PM Explaining */}
          <CartoonCharacter x={180} y={285} scale={1.0} role="pm" mood="happy" facing="right" holding="clipboard" />

          <text
            x={600}
            y={435}
            textAnchor="middle"
            fill="#0F172A"
            fontSize={17}
            fontWeight={800}
            fontFamily={IBM_ARABIC}
            style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}
          >
            التحليل النوعي يرتب الأولويات أولاً، ثم التحليل الكمي (EMV) يحسم القرار المالي
          </text>
        </svg>
      </div>
    </EditorialSheet>
  );
};
