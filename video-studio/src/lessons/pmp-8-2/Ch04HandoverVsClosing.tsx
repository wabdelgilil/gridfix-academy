import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter } from '../../design/CartoonStudio';
import { EditorialSheet } from '../../design/EditorialSheet';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch04HandoverVsClosing: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - 10, fps, config: SPRING_CRISP });
  const bob = Math.sin(frame * 0.09) * 2;
  return (
    <EditorialSheet courseCode="PMP 2026" chapterTitle="الفرق في الامتحان: التسليم (Handover) مقابل الإغلاق (Closing)" figureCode="FIG 8.2 // HANDOVER VS CLOSING" sheetLabel="PMP 8.2 // 04 / 05" referenceNote="PMBOK 8TH EDITION • ECO 2026">
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <CartoonCharacter x={155} y={288} bob={bob} scale={0.96} role="pm" mood="happy" facing="right" holding="clipboard" />
          <g opacity={enter}>
            <rect x={300} y={120} width={390} height={180} rx={12} fill="#064E3B" stroke={PMP_THEME.emerald} strokeWidth={3} />
            <text x={495} y={165} textAnchor="middle" fill="#A7F3D0" fontSize={16} fontWeight={900} fontFamily={IBM_MONO}>HANDOVER (التسليم)</text>
            <text x={495} y={215} textAnchor="middle" fill="#FFFFFF" fontSize={16} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>تمكين التشغيل: تدريب + وثائق + دعم</text>

            <rect x={730} y={120} width={390} height={180} rx={12} fill="#0F172A" stroke={PMP_THEME.gold} strokeWidth={3} />
            <text x={925} y={165} textAnchor="middle" fill={PMP_THEME.gold} fontSize={16} fontWeight={900} fontFamily={IBM_MONO}>CLOSING (الإغلاق)</text>
            <text x={925} y={215} textAnchor="middle" fill="#FFFFFF" fontSize={16} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>إداري ومالي: عقود + فواتير + أرشفة</text>
          </g>
          <text x={600} y={405} textAnchor="middle" fill="#0F172A" fontSize={17} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            ابدأ تجهيز التسليم مبكراً حتى يصبح المستلم قادراً على التشغيل دون الرجوع إليك
          </text>
        </svg>
      </div>
    </EditorialSheet>
  );
};
