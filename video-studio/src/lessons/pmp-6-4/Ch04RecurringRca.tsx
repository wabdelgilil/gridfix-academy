import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch04RecurringRca: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - 10, fps, config: SPRING_CRISP });
  return (
    <ExecutiveBoardFrame title="المشكلة المتكررة: تحليل السبب الجذري (RCA) ومنع التكرار" statusLabel="ROOT CAUSE ANALYSIS" statusColor={PMP_THEME.emerald} sheetLabel="PMP 6.4 // 04 / 05">
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <line x1={60} y1={365} x2={1140} y2={365} stroke="#334155" strokeWidth={4} />
          <g opacity={enter}>
            <CartoonCharacter x={220} y={298} scale={0.96} role="dev" mood="focused" facing="right" holding="wrench" />
            <CartoonSpeechBubble x={220} y={132} w={235} text="لا نكتفي بالمسكّن المؤقت!" color="#92400E" bg="#FEF3C7" />
            <rect x={430} y={115} width={360} height={175} rx={14} fill="#0F172A" stroke={PMP_THEME.emerald} strokeWidth={2.5} />
            <text x={610} y={158} textAnchor="middle" fill={PMP_THEME.gold} fontSize={16} fontWeight={900} fontFamily={IBM_MONO}>RCA → PROCESS FIX → LESSON</text>
            <text x={610} y={205} textAnchor="middle" fill="#FFFFFF" fontSize={16} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>تحليل السبب الجذري (5 Whys)</text>
            <text x={610} y={245} textAnchor="middle" fill="#A7F3D0" fontSize={15} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>تحديث إجراء العمل لمنع التكرار</text>
            <CartoonCharacter x={990} y={298} scale={0.96} role="pm" mood="happy" facing="left" holding="clipboard" />
            <CartoonSpeechBubble x={990} y={132} w={220} text="تم إغلاق المشكلة جذرياً!" color="#065F46" bg="#D1FAE5" />
          </g>
          <text x={600} y={425} textAnchor="middle" fill="#E2E8F0" fontSize={18} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            في البيئة الرشيقة تُسمى العقبة (Impediment) ويزيلها الـ Scrum Master لتمكين الفريق
          </text>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
