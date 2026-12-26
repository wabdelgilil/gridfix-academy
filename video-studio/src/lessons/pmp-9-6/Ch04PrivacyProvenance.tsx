import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { EditorialSheet } from '../../design/EditorialSheet';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch04PrivacyProvenance: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - 10, fps, config: SPRING_CRISP });
  const bob = Math.sin(frame * 0.09) * 2;
  return (
    <EditorialSheet courseCode="PMP 2026" chapterTitle="الخصوصية ومصدر البيانات وتكرار تدقيق التحيز" figureCode="FIG 9.6 // PRIVACY & PROVENANCE" sheetLabel="PMP 9.6 // 04 / 05" referenceNote="PMBOK 8TH EDITION • ECO 2026">
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <CartoonCharacter x={180} y={288} bob={bob} scale={0.96} role="pm" mood="focused" facing="right" holding="key" />
          <CartoonSpeechBubble x={185} y={120} w={235} text="لا لبيانات العملاء بلا إذن تعاقدي!" color="#991B1B" bg="#FEE2E2" />
          <g opacity={enter}>
            <rect x={360} y={120} width={760} height={180} rx={14} fill="#0F172A" stroke={PMP_THEME.emerald} strokeWidth={3} />
            <text x={740} y={165} textAnchor="middle" fill={PMP_THEME.gold} fontSize={17} fontWeight={900} fontFamily={IBM_MONO}>PROVENANCE + PRIVACY + RE-AUDIT ON DATA CHANGE</text>
            <text x={740} y={212} textAnchor="middle" fill="#FFFFFF" fontSize={17} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              سجل مصدر البيانات + تحقق من الخصوصية والسماح التعاقدي أولاً
            </text>
            <text x={740} y={252} textAnchor="middle" fill="#A7F3D0" fontSize={16} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              أعد تدقيق التحيز عند كل تغيير في مصدر البيانات
            </text>
          </g>
          <text x={600} y={405} textAnchor="middle" fill="#0F172A" fontSize={17} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            أي تدهور في مؤشرات AI أو ESG يُسجَّل فوراً كخطر بمالك واستجابة
          </text>
        </svg>
      </div>
    </EditorialSheet>
  );
};
