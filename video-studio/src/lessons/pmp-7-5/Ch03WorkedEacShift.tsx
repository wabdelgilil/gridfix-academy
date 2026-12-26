import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch03WorkedEacShift: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - 10, fps, config: SPRING_CRISP });
  const h1 = interpolate(enter, [0, 1], [0, 190]);
  const h2 = interpolate(enter, [0, 1], [0, 182]);
  const bob = Math.sin(frame * 0.09) * 2;
  return (
    <ExecutiveBoardFrame title="مثال محسوب: EAC تحسّن بـ 5,051$ فقط وما زال العجز 22,222$!" statusLabel="EAC FORECAST" statusColor={PMP_THEME.gold} sheetLabel="PMP 7.5 // 03 / 05">
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <rect x={330} y={42} width={810} height={330} rx={14} fill="#0F172A" stroke="#1E293B" strokeWidth={2.5} />
          <line x1={365} y1={320} x2={1095} y2={320} stroke="#475569" strokeWidth={3} />
          <rect x={445} y={320 - h1} width={140} height={h1} rx={8} fill="#DC2626" />
          <text x={515} y={306 - h1} textAnchor="middle" fill="#FCA5A5" fontSize={18} fontWeight={900} fontFamily={IBM_MONO}>EAC1 $227,273</text>
          <rect x={685} y={320 - h2} width={140} height={h2} rx={8} fill="#F59E0B" />
          <text x={755} y={306 - h2} textAnchor="middle" fill={PMP_THEME.gold} fontSize={18} fontWeight={900} fontFamily={IBM_MONO}>EAC2 $222,222</text>
          <rect x={895} y={135} width={215} height={135} rx={12} fill="#7F1D1D" stroke="#EF4444" strokeWidth={2.5} />
          <text x={1002} y={175} textAnchor="middle" fill="#FCA5A5" fontSize={15} fontWeight={900} fontFamily={IBM_MONO}>VAC: -$22,222</text>
          <text x={1002} y={215} textAnchor="middle" fill="#FFFFFF" fontSize={14} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>تحسن 5k$ فقط! افتح إجراء تكلفة</text>
          <CartoonCharacter x={175} y={295} bob={bob} scale={0.96} role="pm" mood="focused" facing="right" holding="tablet" />
          <CartoonSpeechBubble x={180} y={125} w={230} text="محتاجين إجراء منفصل للموردين!" color="#991B1B" bg="#FEE2E2" />
          <text x={600} y={425} textAnchor="middle" fill="#E2E8F0" fontSize={18} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            تحسن SPI وحده لا يوقف نزيف التكلفة؛ راقب BAC − EAC دائماً
          </text>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
