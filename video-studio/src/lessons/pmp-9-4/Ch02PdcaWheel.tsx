import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter } from '../../design/CartoonStudio';
import { EditorialSheet } from '../../design/EditorialSheet';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch02PdcaWheel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - 10, fps, config: SPRING_CRISP });
  const steps = [
    { code: 'PLAN', label: 'خطّط لعينة صغيرة', x: 280 },
    { code: 'DO', label: 'نفّذ لمدة قصيرة', x: 495 },
    { code: 'CHECK', label: 'قارن البيانات', x: 710 },
    { code: 'ACT', label: 'ثبّت المعيار (SOP)', x: 925 },
  ];
  return (
    <EditorialSheet courseCode="PMP 2026" chapterTitle="دورة PDCA وثقافة التحسين التدريجي (Kaizen)" figureCode="FIG 9.4 // PDCA CYCLE" sheetLabel="PMP 9.4 // 02 / 03" referenceNote="PMBOK 8TH EDITION • ECO 2026">
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <CartoonCharacter x={140} y={288} scale={0.96} role="pm" mood="happy" facing="right" holding="tablet" />
          {steps.map((s) => (
            <g key={s.code} opacity={enter}>
              <rect x={s.x} y={135} width={185} height={150} rx={12} fill="#0F172A" stroke={PMP_THEME.emerald} strokeWidth={2.5} />
              <text x={s.x + 92} y={178} textAnchor="middle" fill={PMP_THEME.gold} fontSize={16} fontWeight={900} fontFamily={IBM_MONO}>{s.code}</text>
              <text x={s.x + 92} y={228} textAnchor="middle" fill="#FFFFFF" fontSize={16} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>{s.label}</text>
            </g>
          ))}
          <text x={600} y={405} textAnchor="middle" fill="#0F172A" fontSize={17} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            Kaizen: تحسينات صغيرة متكررة من الفريق مثبتة بالأرقام وليس بالانطباع
          </text>
        </svg>
      </div>
    </EditorialSheet>
  );
};
