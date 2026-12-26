import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch03PostHandoverReview: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - 10, fps, config: SPRING_CRISP });
  const bob = Math.sin(frame * 0.09) * 2;
  return (
    <ExecutiveBoardFrame title="القياس بعد التسليم (Month 6): كشف حواجز التبني وتخفيف الضرر الجانبي" statusLabel="POST-HANDOVER VALUE" statusColor={PMP_THEME.emerald} sheetLabel="PMP 8.4 // 03 / 05">
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <CartoonCharacter x={180} y={295} bob={bob} scale={0.96} role="sponsor" mood="focused" facing="right" holding="clipboard" />
          <CartoonSpeechBubble x={185} y={125} w={230} text="نقيس الأثر الفعلي بعد 6 أشهر!" color="#065F46" bg="#D1FAE5" />
          <g opacity={enter}>
            <rect x={360} y={105} width={760} height={195} rx={14} fill="#0F172A" stroke={PMP_THEME.emerald} strokeWidth={2.5} />
            <text x={740} y={148} textAnchor="middle" fill={PMP_THEME.gold} fontSize={17} fontWeight={900} fontFamily={IBM_MONO}>BENEFIT OWNER TRACKING</text>
            <text x={740} y={198} textAnchor="middle" fill="#FFFFFF" fontSize={17} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              المخرج سُلِّم، لكن المستخدمين لم يطبقوا سير العمل الجديد
            </text>
            <text x={740} y={245} textAnchor="middle" fill="#A7F3D0" fontSize={16} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              تحديث خطة التغيير + إعادة القياس بعد 3 أشهر
            </text>
          </g>
          <text x={600} y={425} textAnchor="middle" fill="#E2E8F0" fontSize={18} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            الفائدة تختلف عن المخرج؛ هي التحسن القابل للقياس في أداء الأعمال
          </text>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
