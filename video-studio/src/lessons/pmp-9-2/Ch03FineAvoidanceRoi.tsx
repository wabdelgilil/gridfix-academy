import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch03FineAvoidanceRoi: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - 10, fps, config: SPRING_CRISP });
  const h1 = interpolate(enter, [0, 1], [0, 50]);
  const h2 = interpolate(enter, [0, 1], [0, 200]);
  const bob = Math.sin(frame * 0.09) * 2;
  return (
    <ExecutiveBoardFrame title="مثال الامتثال بالأرقام: 6,000$ توثيق تحميك من غرامة 50,000$ (عائد 8.3x)" statusLabel="COMPLIANCE ROI" statusColor={PMP_THEME.emerald} sheetLabel="PMP 9.2 // 03 / 05">
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <rect x={330} y={42} width={810} height={330} rx={14} fill="#0F172A" stroke="#1E293B" strokeWidth={2.5} />
          <line x1={365} y1={320} x2={1095} y2={320} stroke="#475569" strokeWidth={3} />
          <rect x={465} y={320 - h1} width={140} height={h1} rx={8} fill={PMP_THEME.emerald} />
          <text x={535} y={306 - h1} textAnchor="middle" fill="#A7F3D0" fontSize={19} fontWeight={900} fontFamily={IBM_MONO}>$6,000 (10/10)</text>
          <text x={535} y={352} textAnchor="middle" fill="#A7F3D0" fontSize={14} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>تكلفة التوثيق والأدلة</text>
          <rect x={765} y={320 - h2} width={140} height={h2} rx={8} fill="#DC2626" />
          <text x={835} y={306 - h2} textAnchor="middle" fill="#FCA5A5" fontSize={19} fontWeight={900} fontFamily={IBM_MONO}>$50,000 FINE</text>
          <text x={835} y={352} textAnchor="middle" fill="#FCA5A5" fontSize={14} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>غرامة محتملة (7/10)</text>
          <CartoonCharacter x={175} y={295} bob={bob} scale={0.96} role="pm" mood="happy" facing="right" holding="clipboard" />
          <CartoonSpeechBubble x={180} y={125} w={230} text="10/10 أدلة = عائد 8.3 دولار!" color="#065F46" bg="#D1FAE5" />
          <text x={600} y={425} textAnchor="middle" fill={PMP_THEME.gold} fontSize={18} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            عدم الامتثال قد يوقف المشروع بالكامل؛ لذا يُعامل كخطر مرتفع الأولوية
          </text>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
