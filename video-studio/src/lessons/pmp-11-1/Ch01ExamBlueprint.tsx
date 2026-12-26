import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch01ExamBlueprint: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - 8, fps, config: SPRING_CRISP });

  return (
    <ExecutiveBoardFrame title="محاكي امتحان PMP 2026: 180 سؤالاً في 240 دقيقة (80 ثانية/سؤال)" statusLabel="EXAM SIMULATOR" statusColor={PMP_THEME.gold} sheetLabel="PMP 11.1 // 01 / 03">
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <line x1={40} y1={365} x2={1160} y2={365} stroke="#334155" strokeWidth={4} />
          <g opacity={enter}>
            <CartoonCharacter x={180} y={298} scale={0.96} role="pm" mood="focused" facing="right" holding="tablet" />
            <CartoonSpeechBubble x={180} y={132} w={230} text="3 جولات × 60 سؤالاً + استراحتين!" color="#1E3A8A" bg="#DBEAFE" />

            <rect x={390} y={95} width={450} height={200} rx={14} fill="#0F172A" stroke={PMP_THEME.emerald} strokeWidth={2.5} />
            <text x={615} y={138} textAnchor="middle" fill={PMP_THEME.gold} fontSize={17} fontWeight={900} fontFamily={IBM_MONO}>ECO JULY 2026 WEIGHTS</text>
            <text x={615} y={180} textAnchor="middle" fill="#FFFFFF" fontSize={16} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>الأفراد 33% • العمليات 41% • بيئة الأعمال 26%</text>
            <text x={615} y={222} textAnchor="middle" fill="#A7F3D0" fontSize={15} fontWeight={800} fontFamily={IBM_MONO}>40% PREDICTIVE | 60% AGILE &amp; HYBRID</text>
            <text x={615} y={260} textAnchor="middle" fill="#38BDF8" fontSize={15} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>متوسط الوقت: 80 ثانية لكل سؤال</text>

            <CartoonCharacter x={1020} y={298} scale={0.96} role="sponsor" mood="happy" facing="left" holding="clipboard" />
            <CartoonSpeechBubble x={1020} y={132} w={220} text="درّب نفسك تحت ضغط الوقت!" color="#065F46" bg="#D1FAE5" />
          </g>
          <text x={600} y={425} textAnchor="middle" fill="#E2E8F0" fontSize={18} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            المحاكي الكامل يحوّل معرفتك النظرية إلى أداء فعلي تحت ضغط الـ 240 دقيقة
          </text>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
