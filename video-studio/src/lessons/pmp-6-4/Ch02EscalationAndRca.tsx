import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { EditorialSheet } from '../../design/EditorialSheet';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch02EscalationAndRca: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const b1 = spring({ frame: frame - 10, fps, config: SPRING_CRISP });
  const b2 = spring({ frame: frame - 42, fps, config: SPRING_CRISP });
  const hLoss = interpolate(b1, [0, 1], [0, 210]);
  const hManual = interpolate(b2, [0, 1], [0, 80]);

  return (
    <EditorialSheet
      courseCode="PMP 2026"
      chapterTitle="التصعيد المنظّم والتحليل الجذري (Escalation & RCA)"
      figureCode="FIG 6.4 // ESCALATION & RCA"
      sheetLabel="PMP 6.4 // 02 / 03"
      referenceNote="PMBOK 8TH EDITION • ECO 2026"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <line x1={380} y1={345} x2={930} y2={345} stroke="#334155" strokeWidth={3} />
          <line x1={380} y1={105} x2={380} y2={345} stroke="#334155" strokeWidth={3} />

          {/* Bar 1: Wait > 4h ($16,000 Loss) */}
          <rect x={460} y={345 - hLoss} width={135} height={hLoss} rx={8} fill="#DC2626" />
          <text x={527} y={334 - hLoss} textAnchor="middle" fill="#991B1B" fontSize={20} fontWeight={900} fontFamily={IBM_MONO} opacity={b1}>
            $16,000
          </text>
          <text x={527} y={376} textAnchor="middle" fill="#0F172A" fontSize={15} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            استمرار التوقف (4 ساعات)
          </text>

          {/* Bar 2: Escalated Manual Fallback ($6,000) */}
          <rect x={715} y={345 - hManual} width={135} height={hManual} rx={8} fill={PMP_THEME.emerald} />
          <text x={782} y={334 - hManual} textAnchor="middle" fill="#065F46" fontSize={20} fontWeight={900} fontFamily={IBM_MONO} opacity={b2}>
            $6,000
          </text>
          <text x={782} y={376} textAnchor="middle" fill="#0F172A" fontSize={15} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            تشغيل يدوي بديل (وفر 10k$)
          </text>

          {/* PM escalating to Sponsor */}
          <CartoonCharacter x={180} y={278} scale={0.94} role="pm" mood="focused" facing="right" holding="clipboard" />
          <CartoonCharacter x={1020} y={278} scale={0.96} role="sponsor" mood="happy" facing="left" holding="key" />
          <CartoonSpeechBubble x={1010} y={118} w={235} text="موافق على البديل اليدوي + تحليل جذري!" color="#065F46" bg="#D1FAE5" />

          <text x={600} y={428} textAnchor="middle" fill="#0F172A" fontSize={17} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            صعّد للراعي بتحليل أثر وخيارات واضحة، ثم أغلق السبب الجذري في الدروس المستفادة
          </text>
        </svg>
      </div>
    </EditorialSheet>
  );
};
