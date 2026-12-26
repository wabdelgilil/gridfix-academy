import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { EditorialSheet } from '../../design/EditorialSheet';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch04LearningTimeRoi: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - 10, fps, config: SPRING_CRISP });
  const h1 = interpolate(enter, [0, 1], [0, 195]);
  const h2 = interpolate(enter, [0, 1], [0, 65]);
  const bob = Math.sin(frame * 0.09) * 2;
  return (
    <EditorialSheet courseCode="PMP 2026" chapterTitle="مثال محسوب: تقليص زمن الملاحظة من 6 أسابيع لسبرنت واحد يوفّر 10,000$" figureCode="FIG 10.1 // LEARNING TIME ROI" sheetLabel="PMP 10.1 // 04 / 05" referenceNote="PMBOK 8TH EDITION • AGILE GUIDE">
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <line x1={380} y1={345} x2={930} y2={345} stroke="#334155" strokeWidth={3} />
          <line x1={380} y1={95} x2={380} y2={345} stroke="#334155" strokeWidth={3} />
          <rect x={460} y={345 - h1} width={125} height={h1} rx={8} fill="#DC2626" />
          <text x={522} y={334 - h1} textAnchor="middle" fill="#991B1B" fontSize={19} fontWeight={900} fontFamily={IBM_MONO}>6 WEEKS (-15k$)</text>
          <rect x={710} y={345 - h2} width={125} height={h2} rx={8} fill={PMP_THEME.emerald} />
          <text x={772} y={334 - h2} textAnchor="middle" fill="#065F46" fontSize={19} fontWeight={900} fontFamily={IBM_MONO}>2 WEEKS (+10k$ ✓)</text>
          <CartoonCharacter x={180} y={278} bob={bob} scale={0.96} role="pm" mood="happy" facing="right" holding="clipboard" />
          <CartoonSpeechBubble x={185} y={115} w={230} text="تعديل الأولوية كل سبرنت!" color="#065F46" bg="#D1FAE5" />
          <text x={600} y={415} textAnchor="middle" fill="#0F172A" fontSize={17} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            تقليص 4 أسابيع تأخير × 2,500$/أسبوع = وفر صافي 10,000$
          </text>
        </svg>
      </div>
    </EditorialSheet>
  );
};
