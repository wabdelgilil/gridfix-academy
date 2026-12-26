import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter } from '../../design/CartoonStudio';
import { EditorialSheet } from '../../design/EditorialSheet';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch03WorkedEmvComparison: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const b1 = spring({ frame: frame - 10, fps, config: SPRING_CRISP });
  const b2 = spring({ frame: frame - 35, fps, config: SPRING_CRISP });
  const b3 = spring({ frame: frame - 60, fps, config: SPRING_CRISP });
  const hMit = interpolate(b3, [0, 1], [0, 88]);

  return (
    <EditorialSheet
      courseCode="PMP 2026"
      chapterTitle="مثال محسوب: مقارنة النقل بالتخفيف والقبول بمعادلة EMV"
      figureCode="FIG 6.2 // RESPONSE COST VS EMV"
      sheetLabel="PMP 6.2 // 03 / 05"
      referenceNote="PMBOK 8TH EDITION • ECO 2026"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <line x1={330} y1={345} x2={1080} y2={345} stroke="#334155" strokeWidth={3} />
          <line x1={330} y1={95} x2={330} y2={345} stroke="#334155" strokeWidth={3} />

          {/* Option 1: Transfer ($15,500) */}
          <g opacity={b1}>
            <rect x={390} y={135} width={145} height={210} rx={8} fill="#DC2626" />
            <text x={462} y={122} textAnchor="middle" fill="#991B1B" fontSize={19} fontWeight={900} fontFamily={IBM_MONO}>$15,500</text>
            <text x={462} y={376} textAnchor="middle" fill="#0F172A" fontSize={14} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>نقل بعقد (الأغلى)</text>
          </g>

          {/* Option 2: Accept ($10,000 EMV) */}
          <g opacity={b2}>
            <rect x={630} y={210} width={145} height={135} rx={8} fill="#F59E0B" />
            <text x={702} y={197} textAnchor="middle" fill="#92400E" fontSize={19} fontWeight={900} fontFamily={IBM_MONO}>$10,000</text>
            <text x={702} y={376} textAnchor="middle" fill="#0F172A" fontSize={14} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>قبول (40% × 25k$)</text>
          </g>

          {/* Option 3: Mitigate ($4,000 + $2,500 = $6,500) */}
          <g opacity={b3}>
            <rect x={870} y={345 - hMit} width={145} height={hMit} rx={8} fill={PMP_THEME.emerald} />
            <text x={942} y={332 - hMit} textAnchor="middle" fill="#065F46" fontSize={19} fontWeight={900} fontFamily={IBM_MONO}>$6,500 ✓</text>
            <text x={942} y={376} textAnchor="middle" fill="#065F46" fontSize={14} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>تخفيف (وفر 9,000$!)</text>
          </g>

          <CartoonCharacter x={165} y={278} scale={0.96} role="pm" mood="happy" facing="right" holding="tablet" />
          <text x={600} y={425} textAnchor="middle" fill="#0F172A" fontSize={17} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            مراجعات أسبوعية بـ 4k$ خفّضت الاحتمال من 40% إلى 10% ← أقل تكلفة إجمالية (6,500$)
          </text>
        </svg>
      </div>
    </EditorialSheet>
  );
};
