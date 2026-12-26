import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter } from '../../design/CartoonStudio';
import { EditorialSheet } from '../../design/EditorialSheet';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch02FourReadinessPillars: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - 10, fps, config: SPRING_CRISP });

  const pillars = [
    { code: '1. ASSETS', title: 'الأصول والضمانات', x: 290 },
    { code: '2. DATA', title: 'البيانات والتراخيص', x: 510 },
    { code: '3. TRAINING', title: 'تدريب المستخدمين', x: 730 },
    { code: '4. SUPPORT', title: 'مالك الدعم والتصعيد', x: 950 },
  ];

  return (
    <EditorialSheet
      courseCode="PMP 2026"
      chapterTitle="عناصر الجاهزية التشغيلية الأربعة في التسليم"
      figureCode="FIG 8.2 // 4 HANDOVER PILLARS"
      sheetLabel="PMP 8.2 // 02 / 03"
      referenceNote="PMBOK 8TH EDITION • ECO 2026"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <CartoonCharacter x={140} y={288} scale={0.96} role="pm" mood="happy" facing="right" holding="clipboard" />

          {pillars.map((p) => (
            <g key={p.code} opacity={enter}>
              <rect x={p.x} y={135} width={190} height={155} rx={12} fill="#0F172A" stroke={PMP_THEME.emerald} strokeWidth={2.5} />
              <text x={p.x + 95} y={178} textAnchor="middle" fill={PMP_THEME.gold} fontSize={14} fontWeight={900} fontFamily={IBM_MONO}>
                {p.code}
              </text>
              <text x={p.x + 95} y={228} textAnchor="middle" fill="#FFFFFF" fontSize={16} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
                {p.title}
              </text>
            </g>
          ))}

          <text x={600} y={405} textAnchor="middle" fill="#0F172A" fontSize={17} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            ابدأ تجهيز التسليم قبل الموعد النهائي بوقت كافٍ مع فترة انتقالية لمراقبة التبني
          </text>
        </svg>
      </div>
    </EditorialSheet>
  );
};
