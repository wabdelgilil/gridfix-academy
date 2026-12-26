import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch01HookResponseChoice: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - 8, fps, config: SPRING_CRISP });

  return (
    <ExecutiveBoardFrame
      title="لغز الاستجابة للمخاطر: متى ندفع، متى ننقل، ومتى نقبل الخطر؟"
      statusLabel="RESPONSE STRATEGY"
      statusColor={PMP_THEME.gold}
      sheetLabel="PMP 6.2 // 01 / 05"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <line x1={40} y1={365} x2={1160} y2={365} stroke="#334155" strokeWidth={4} />
          <g opacity={enter}>
            <CartoonCharacter x={200} y={298} scale={0.96} role="stakeholder" mood="worried" facing="right" holding="tablet" />
            <CartoonSpeechBubble x={200} y={132} w={235} text="قد تتغير متطلبات الواجهة (EMV 10k$)!" color="#991B1B" bg="#FEE2E2" />

            <rect x={420} y={115} width={360} height={155} rx={14} fill="#0F172A" stroke={PMP_THEME.gold} strokeWidth={2.5} />
            <text x={600} y={155} textAnchor="middle" fill={PMP_THEME.gold} fontSize={16} fontWeight={900} fontFamily={IBM_MONO}>
              TRANSFER ($15.5k) vs MITIGATE ($4k)?
            </text>
            <text x={600} y={205} textAnchor="middle" fill="#FFFFFF" fontSize={16} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              لا تعالج كل خطر بنفس الأداة — قارن التكلفة أولاً!
            </text>

            <CartoonCharacter x={1000} y={298} scale={0.98} role="pm" mood="happy" facing="left" holding="clipboard" />
            <CartoonSpeechBubble x={1000} y={132} w={235} text="نختار الاستجابة الأجدى مالياً!" color="#065F46" bg="#D1FAE5" />
          </g>
          <text x={600} y={425} textAnchor="middle" fill="#E2E8F0" fontSize={18} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            لكل تهديد أو فرصة استراتيجية مناسبة تُقاس بالتكلفة والعائد والمحفّز
          </text>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
