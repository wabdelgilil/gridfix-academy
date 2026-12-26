import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch03DomainComparison: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - 10, fps, config: SPRING_CRISP });
  const h1 = interpolate(enter, [0, 1], [0, 180]);
  const h2 = interpolate(enter, [0, 1], [0, 167]);
  const h3 = interpolate(enter, [0, 1], [0, 127]);
  const bob = Math.sin(frame * 0.09) * 2;
  return (
    <ExecutiveBoardFrame title="مقارنة المجالات الثلاثة مقابل عتبة الـ 70%: أين تركز جهدك؟" statusLabel="DOMAIN GAP CHART" statusColor={PMP_THEME.emerald} sheetLabel="PMP 11.2 // 03 / 05">
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <rect x={330} y={42} width={810} height={330} rx={14} fill="#0F172A" stroke="#1E293B" strokeWidth={2.5} />
          <line x1={365} y1={320} x2={1095} y2={320} stroke="#475569" strokeWidth={3} />
          <line x1={365} y1={166} x2={1095} y2={166} stroke={PMP_THEME.gold} strokeWidth={2.5} strokeDasharray="8,6" />
          <text x={1085} y={156} textAnchor="end" fill={PMP_THEME.gold} fontSize={14} fontWeight={900} fontFamily={IBM_MONO}>THRESHOLD: 70%</text>

          <rect x={425} y={320 - h1} width={115} height={h1} rx={6} fill={PMP_THEME.emerald} />
          <text x={482} y={306 - h1} textAnchor="middle" fill="#A7F3D0" fontSize={18} fontWeight={900} fontFamily={IBM_MONO}>82% (0 gap)</text>
          <text x={482} y={352} textAnchor="middle" fill="#CBD5E1" fontSize={14} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>الأفراد (33%)</text>

          <rect x={645} y={320 - h2} width={115} height={h2} rx={6} fill={PMP_THEME.emerald} />
          <text x={702} y={306 - h2} textAnchor="middle" fill="#A7F3D0" fontSize={18} fontWeight={900} fontFamily={IBM_MONO}>76% (0 gap)</text>
          <text x={702} y={352} textAnchor="middle" fill="#CBD5E1" fontSize={14} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>العمليات (41%)</text>

          <rect x={865} y={320 - h3} width={115} height={h3} rx={6} fill="#DC2626" />
          <text x={922} y={306 - h3} textAnchor="middle" fill="#FCA5A5" fontSize={18} fontWeight={900} fontFamily={IBM_MONO}>58% (-3.12!)</text>
          <text x={922} y={352} textAnchor="middle" fill="#FCA5A5" fontSize={14} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>بيئة الأعمال (26%)</text>

          <CartoonCharacter x={175} y={295} bob={bob} scale={0.96} role="pm" mood="happy" facing="right" holding="tablet" />
          <text x={600} y={425} textAnchor="middle" fill="#E2E8F0" fontSize={18} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            بعد خطة أسبوعين: ارتفعت بيئة الأعمال لـ 69% (+2.86 نقطة مكتسبة)
          </text>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
