import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { EditorialSheet } from '../../design/EditorialSheet';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch04WarrantyOpsHandover: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - 10, fps, config: SPRING_CRISP });
  const bob = Math.sin(frame * 0.09) * 2;
  return (
    <EditorialSheet courseCode="PMP 2026" chapterTitle="فخ الامتحان: الضمان والصيانة لا يلغيان بالإغلاق، بل ينتقلان للتشغيل!" figureCode="FIG 8.1 // WARRANTY & OPS TRANSFER" sheetLabel="PMP 8.1 // 04 / 05" referenceNote="PMBOK 8TH EDITION • ECO 2026">
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <CartoonCharacter x={200} y={288} bob={bob} scale={0.96} role="pm" mood="happy" facing="right" holding="key" />
          <CartoonSpeechBubble x={205} y={120} w={230} text="سلّمنا الضمان وخطة الفوائد!" color="#065F46" bg="#D1FAE5" />
          <g opacity={enter}>
            <rect x={390} y={120} width={420} height={175} rx={14} fill="#0F172A" stroke={PMP_THEME.emerald} strokeWidth={3} />
            <text x={600} y={165} textAnchor="middle" fill={PMP_THEME.gold} fontSize={16} fontWeight={900} fontFamily={IBM_MONO}>PROJECT → OPERATIONS</text>
            <text x={600} y={212} textAnchor="middle" fill="#FFFFFF" fontSize={17} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>الصيانة + الضمان + قياس الفوائد</text>
            <text x={600} y={252} textAnchor="middle" fill="#A7F3D0" fontSize={16} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>تنتقل رسمياً إلى مالك التشغيل</text>
          </g>
          <CartoonCharacter x={990} y={288} bob={bob} scale={0.96} role="sponsor" mood="happy" facing="left" holding="clipboard" />
          <CartoonSpeechBubble x={985} y={120} w={225} text="استلمنا وخطة القياس جاهزة!" color="#1E3A8A" bg="#DBEAFE" />
          <text x={600} y={405} textAnchor="middle" fill="#0F172A" fontSize={17} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            في البيئة الرشيقة: كل إصدار ينتهي باستلام، والإغلاق النهائي يصفّي كل الالتزامات
          </text>
        </svg>
      </div>
    </EditorialSheet>
  );
};
