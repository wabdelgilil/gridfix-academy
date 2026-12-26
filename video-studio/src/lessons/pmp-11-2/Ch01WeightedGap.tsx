import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch01WeightedGap: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - 8, fps, config: SPRING_CRISP });

  return (
    <ExecutiveBoardFrame title="التقرير التشخيصي: الفجوة المرجّحة = (العتبة − الأداء) × الوزن" statusLabel="DIAGNOSTIC REPORT" statusColor={PMP_THEME.gold} sheetLabel="PMP 11.2 // 01 / 03">
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <line x1={40} y1={365} x2={1160} y2={365} stroke="#334155" strokeWidth={4} />
          <g opacity={enter}>
            <CartoonCharacter x={180} y={298} scale={0.96} role="pm" mood="focused" facing="right" holding="clipboard" />
            <CartoonSpeechBubble x={180} y={132} w={230} text="العتبة 70%.. أين أكبر فجوة؟" color="#92400E" bg="#FEF3C7" />

            <rect x={390} y={95} width={450} height={200} rx={14} fill="#0F172A" stroke={PMP_THEME.emerald} strokeWidth={2.5} />
            <text x={615} y={138} textAnchor="middle" fill={PMP_THEME.gold} fontSize={16} fontWeight={900} fontFamily={IBM_MONO}>WEIGHTED GAP PRIORITY</text>
            <text x={615} y={178} textAnchor="middle" fill="#A7F3D0" fontSize={15} fontWeight={800} fontFamily={IBM_MONO}>PEOPLE 82% &amp; PROCESS 76% → GAP = 0</text>
            <text x={615} y={218} textAnchor="middle" fill="#FCA5A5" fontSize={16} fontWeight={900} fontFamily={IBM_MONO}>BIZ ENV 58%: (70-58)×0.26 = 3.12 PTS!</text>
            <text x={615} y={258} textAnchor="middle" fill="#38BDF8" fontSize={15} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>بعد أسبوعين: ارتفعت لـ 69% (+2.86 نقطة)</text>

            <CartoonCharacter x={1020} y={298} scale={0.96} role="pm" mood="happy" facing="left" holding="tablet" />
            <CartoonSpeechBubble x={1020} y={132} w={225} text="ابدأ ببيئة الأعمال أولاً!" color="#065F46" bg="#D1FAE5" />
          </g>
          <text x={600} y={425} textAnchor="middle" fill="#E2E8F0" fontSize={18} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            الوزن والفجوة معاً يحددان أولوية المذاكرة — لا الترتيب الأبجدي للمجالات!
          </text>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
