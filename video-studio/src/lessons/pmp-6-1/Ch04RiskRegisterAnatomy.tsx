import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { EditorialSheet } from '../../design/EditorialSheet';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch04RiskRegisterAnatomy: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - 10, fps, config: SPRING_CRISP });

  return (
    <EditorialSheet
      courseCode="PMP 2026"
      chapterTitle="فخ الامتحان: الخطر بلا مالك ومحفّز مجرد ملاحظة!"
      figureCode="FIG 6.1 // RISK REGISTER ANATOMY"
      sheetLabel="PMP 6.1 // 04 / 05"
      referenceNote="PMBOK 8TH EDITION • ECO 2026"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <CartoonCharacter x={165} y={288} scale={0.96} role="pm" mood="happy" facing="right" holding="tablet" />
          <CartoonSpeechBubble x={175} y={120} w={230} text="الخطر يشمل التهديدات والفرص!" color="#065F46" bg="#D1FAE5" />

          <g opacity={enter}>
            <rect x={315} y={105} width={820} height={200} rx={14} fill="#0F172A" stroke={PMP_THEME.gold} strokeWidth={3} />
            <text x={725} y={148} textAnchor="middle" fill={PMP_THEME.gold} fontSize={17} fontWeight={900} fontFamily={IBM_MONO}>
              RISK REGISTER MANDATORY FIELDS
            </text>
            <text x={725} y={196} textAnchor="middle" fill="#FFFFFF" fontSize={18} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              1. الوصف والسبب  •  2. الاحتمال والأثر  •  3. المحفّز (Trigger)
            </text>
            <text x={725} y={244} textAnchor="middle" fill="#A7F3D0" fontSize={18} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              4. المالك المسؤول (Risk Owner)  •  5. خطة الاستجابة المعتمدة
            </text>
          </g>

          <text x={600} y={410} textAnchor="middle" fill="#0F172A" fontSize={17} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            في الامتحان: الخطر قد يكون إيجابياً (فرصة) أو سلبياً (تهديد)، ويجب توثيقه بالمالك والمحفّز
          </text>
        </svg>
      </div>
    </EditorialSheet>
  );
};
