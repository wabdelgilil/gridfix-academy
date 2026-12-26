import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch01IncompleteClosure: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - 8, fps, config: SPRING_CRISP });
  const stop = spring({ frame: frame - 42, fps, config: SPRING_CRISP });

  return (
    <ExecutiveBoardFrame
      title="فخ الإغلاق الناقص: فاتورة 18k$ معلّقة قد تكلفك 40k$!"
      statusLabel="FORMAL CLOSING"
      statusColor={PMP_THEME.crimson}
      sheetLabel="PMP 8.1 // 01 / 03"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <line x1={40} y1={365} x2={1160} y2={365} stroke="#334155" strokeWidth={4} />

          {/* Worker leaving thinking building is done */}
          <g opacity={enter}>
            <CartoonCharacter x={205} y={298} scale={0.94} role="worker" mood="happy" facing="right" holding="wrench" />
            <CartoonSpeechBubble x={205} y={132} w={215} text="سلّمنا المبنى، نغلق اليوم!" color="#92400E" bg="#FEF3C7" />
          </g>

          {/* PM Stopping Closure */}
          <g opacity={stop}>
            <CartoonCharacter x={520} y={298} scale={0.98} role="pm" mood="focused" facing="left" holding="clipboard" />
            <CartoonSpeechBubble x={520} y={132} w={245} text="انتظر! الجاهزية 4/6 (66.7%) فقط!" color="#991B1B" bg="#FEE2E2" />

            <rect x={720} y={100} width={410} height={195} rx={14} fill="#0F172A" stroke={PMP_THEME.gold} strokeWidth={2.5} />
            <text x={925} y={142} textAnchor="middle" fill="#FCA5A5" fontSize={17} fontWeight={900} fontFamily={IBM_MONO}>
              OPEN INVOICE: $18,000
            </text>
            <text x={925} y={182} textAnchor="middle" fill="#FFFFFF" fontSize={16} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              تأخير أسبوع للإغلاق السليم = 2,000$
            </text>
            <text x={925} y={222} textAnchor="middle" fill="#A7F3D0" fontSize={16} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              يحمي من مطالبة قانونية بـ 40,000$!
            </text>
          </g>

          <text x={600} y={425} textAnchor="middle" fill="#E2E8F0" fontSize={18} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            الإغلاق ليس لحظة تسليم المخرج؛ هو تسوية كل العقود والمدفوعات وأرشفة الوثائق
          </text>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
