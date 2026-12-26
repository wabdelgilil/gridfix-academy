import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch03WorkedEacForecast: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - 10, fps, config: SPRING_CRISP });
  const hBac = interpolate(enter, [0, 1], [0, 165]);
  const hEac = interpolate(enter, [0, 1], [0, 180]);
  const bob = Math.sin(frame * 0.09) * 2;
  return (
    <ExecutiveBoardFrame title="مثال التنبؤ بالأرقام: SPI 0.82 و CPI 0.95 → عجز 13,158$" statusLabel="FORECAST CALCULATION" statusColor={PMP_THEME.gold} sheetLabel="PMP 7.2 // 03 / 05">
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <rect x={330} y={42} width={810} height={330} rx={14} fill="#0F172A" stroke="#1E293B" strokeWidth={2.5} />
          <line x1={365} y1={320} x2={1095} y2={320} stroke="#475569" strokeWidth={3} />
          <rect x={445} y={320 - hBac} width={140} height={hBac} rx={8} fill="#38BDF8" />
          <text x={515} y={306 - hBac} textAnchor="middle" fill="#7DD3FC" fontSize={19} fontWeight={900} fontFamily={IBM_MONO}>BAC $250k</text>
          <rect x={685} y={320 - hEac} width={140} height={hEac} rx={8} fill="#DC2626" />
          <text x={755} y={306 - hEac} textAnchor="middle" fill="#FCA5A5" fontSize={19} fontWeight={900} fontFamily={IBM_MONO}>EAC $263.1k</text>
          <rect x={895} y={135} width={215} height={135} rx={12} fill="#064E3B" stroke={PMP_THEME.emerald} strokeWidth={2.5} />
          <text x={1002} y={175} textAnchor="middle" fill={PMP_THEME.gold} fontSize={15} fontWeight={900} fontFamily={IBM_MONO}>VAC: -$13,158</text>
          <text x={1002} y={215} textAnchor="middle" fill="#FFFFFF" fontSize={14} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>طلب تسريع بـ 7k$ قبل البوابة</text>
          <CartoonCharacter x={175} y={295} bob={bob} scale={0.96} role="pm" mood="focused" facing="right" holding="tablet" />
          <CartoonSpeechBubble x={180} y={125} w={225} text="الرقم يفرض توصية واضحة!" color="#065F46" bg="#D1FAE5" />
          <text x={600} y={425} textAnchor="middle" fill="#E2E8F0" fontSize={18} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            الشفافية تعني تقديم الانحراف + التوقع المالي + القرار المطلوب من الراعي
          </text>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
