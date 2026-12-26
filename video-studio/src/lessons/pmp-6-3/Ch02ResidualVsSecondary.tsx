import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter } from '../../design/CartoonStudio';
import { EditorialSheet } from '../../design/EditorialSheet';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch02ResidualVsSecondary: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const b1 = spring({ frame: frame - 10, fps, config: SPRING_CRISP });
  const b2 = spring({ frame: frame - 42, fps, config: SPRING_CRISP });
  const hOrig = interpolate(b1, [0, 1], [0, 220]);
  const hRes = interpolate(b2, [0, 1], [0, 88]);
  const hSec = interpolate(b2, [0, 1], [0, 33]);

  return (
    <EditorialSheet
      courseCode="PMP 2026"
      chapterTitle="المخاطر المتبقية (Residual) مقابل الثانوية (Secondary)"
      figureCode="FIG 6.3 // RESIDUAL VS SECONDARY"
      sheetLabel="PMP 6.3 // 02 / 03"
      referenceNote="PMBOK 8TH EDITION • ECO 2026"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <line x1={370} y1={345} x2={980} y2={345} stroke="#334155" strokeWidth={3} />
          <line x1={370} y1={95} x2={370} y2={345} stroke="#334155" strokeWidth={3} />

          {/* Bar 1: Original Risk ($20,000) */}
          <rect x={460} y={345 - hOrig} width={135} height={hOrig} rx={8} fill="#DC2626" />
          <text x={527} y={334 - hOrig} textAnchor="middle" fill="#991B1B" fontSize={20} fontWeight={900} fontFamily={IBM_MONO} opacity={b1}>
            $20,000
          </text>
          <text x={527} y={376} textAnchor="middle" fill="#0F172A" fontSize={15} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            الخطر الأصلي (0.5 × 40k$)
          </text>

          {/* Bar 2: Stacked Residual ($8,000) + Secondary ($3,000) */}
          <rect x={735} y={345 - hRes} width={135} height={hRes} rx={6} fill="#0284C7" />
          <rect x={735} y={345 - hRes - hSec} width={135} height={hSec} rx={6} fill="#F59E0B" />
          <text x={802} y={334 - hRes - hSec} textAnchor="middle" fill="#0F172A" fontSize={20} fontWeight={900} fontFamily={IBM_MONO} opacity={b2}>
            $11,000
          </text>
          <text x={802} y={376} textAnchor="middle" fill="#0F172A" fontSize={15} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            متبقٍ (8k$) + ثانوي (3k$)
          </text>

          {/* Legend */}
          <g opacity={b2}>
            <rect x={925} y={135} width={235} height={115} rx={12} fill="#F8FAFC" stroke="#CBD5E1" strokeWidth={2} />
            <rect x={945} y={156} width={18} height={18} rx={4} fill="#0284C7" />
            <text x={972} y={171} fill="#0F172A" fontSize={14} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              متبقٍ: بقايا الخطر الأصلي
            </text>
            <rect x={945} y={190} width={18} height={18} rx={4} fill="#F59E0B" />
            <text x={972} y={205} fill="#0F172A" fontSize={14} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              ثانوي: ناتج عن الاستجابة
            </text>
            <text x={1042} y={235} textAnchor="middle" fill={PMP_THEME.emerald} fontSize={15} fontWeight={900} fontFamily={IBM_MONO}>
              NET SAVED: $9,000
            </text>
          </g>

          <CartoonCharacter x={185} y={278} scale={0.98} role="pm" mood="happy" facing="right" holding="clipboard" />

          <text x={600} y={428} textAnchor="middle" fill="#0F172A" fontSize={17} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            في الامتحان: عيّن مالكاً لكل من الخطر المتبقي والخطر الثانوي داخل السجل
          </text>
        </svg>
      </div>
    </EditorialSheet>
  );
};
