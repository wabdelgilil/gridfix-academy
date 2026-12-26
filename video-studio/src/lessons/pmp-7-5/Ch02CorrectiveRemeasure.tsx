import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { EditorialSheet } from '../../design/EditorialSheet';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch02CorrectiveRemeasure: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - 10, fps, config: SPRING_CRISP });

  return (
    <EditorialSheet
      courseCode="PMP 2026"
      chapterTitle="أدوات التصحيح (Crashing vs Fast Tracking) وإعادة القياس"
      figureCode="FIG 7.5 // CORRECTIVE ACTION & RE-MEASURE"
      sheetLabel="PMP 7.5 // 02 / 03"
      referenceNote="PMBOK 8TH EDITION • ECO 2026"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <line x1={60} y1={355} x2={1140} y2={355} stroke="#94A3B8" strokeWidth={4} />

          <g opacity={enter}>
            {/* Fast Tracking */}
            <rect x={280} y={115} width={270} height={175} rx={14} fill="#0F172A" stroke="#F59E0B" strokeWidth={3} />
            <text x={415} y={155} textAnchor="middle" fill={PMP_THEME.gold} fontSize={17} fontWeight={900} fontFamily={IBM_MONO}>
              FAST TRACKING
            </text>
            <text x={415} y={200} textAnchor="middle" fill="#FFFFFF" fontSize={16} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              تنفيذ أنشطة بالتوازي
            </text>
            <text x={415} y={238} textAnchor="middle" fill="#FCA5A5" fontSize={15} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              يوفر وقتاً ↑ لكن يرفع المخاطر ↑
            </text>

            {/* Crashing */}
            <rect x={610} y={115} width={270} height={175} rx={14} fill="#0F172A" stroke="#38BDF8" strokeWidth={3} />
            <text x={745} y={155} textAnchor="middle" fill="#38BDF8" fontSize={17} fontWeight={900} fontFamily={IBM_MONO}>
              CRASHING
            </text>
            <text x={745} y={200} textAnchor="middle" fill="#FFFFFF" fontSize={16} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              إضافة موارد للمسار الحرج
            </text>
            <text x={745} y={238} textAnchor="middle" fill="#FDE68A" fontSize={15} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              يوفر وقتاً ↑ لكن يرفع التكلفة ↑
            </text>
          </g>

          <CartoonCharacter x={150} y={288} scale={0.96} role="pm" mood="focused" facing="right" holding="clipboard" />
          <CartoonCharacter x={1020} y={288} scale={0.96} role="dev" mood="happy" facing="left" holding="tablet" />
          <CartoonSpeechBubble x={1010} y={120} w={215} text="نعيد القياس أسبوعياً!" color="#065F46" bg="#D1FAE5" />

          <text x={600} y={415} textAnchor="middle" fill="#0F172A" fontSize={17} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            بعد كل إجراء تصحيحي: أعد قياس SPI و CPI للتأكد من نجاح الإجراء فعلياً
          </text>
        </svg>
      </div>
    </EditorialSheet>
  );
};
