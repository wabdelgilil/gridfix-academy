import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch01EstimateFunnel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame: frame - 8, fps, config: SPRING_CRISP });
  const focusX = interpolate(frame, [20, 220], [220, 960], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <ExecutiveBoardFrame
      title="تدرّج دقة تقدير التكلفة (ROM → Budget → Definitive)"
      statusLabel="COST ESTIMATION"
      statusColor={PMP_THEME.emerald}
      sheetLabel="PMP 4.2 // 01 / 04"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }} opacity={enter}>
          {/* Precision Cone */}
          <polygon points="180,65 1020,185 1020,255 180,365" fill="rgba(56, 189, 248, 0.1)" stroke="#38BDF8" strokeWidth={3} />
          <line x1={180} y1={220} x2={1040} y2={220} stroke={PMP_THEME.gold} strokeWidth={3} strokeDasharray="8,5" />

          {/* 3 Estimation Stages */}
          {[
            { x: 250, t: '1. تقدير أولي (ROM)', range: '-25% إلى +75%', sub: 'في مرحلة الميثاق', c: '#EF4444' },
            { x: 600, t: '2. تقدير الموازنة', range: '-10% إلى +25%', sub: 'أثناء التخطيط المبدئي', c: PMP_THEME.gold },
            { x: 950, t: '3. تقدير نهائي (Definitive)', range: '-5% إلى +10%', sub: 'من WBS حزمة بحزمة', c: PMP_THEME.emerald },
          ].map((s, i) => (
            <g key={i} transform={`translate(${s.x}, 220)`}>
              <circle cx={0} cy={0} r={12} fill={s.c} />
              <text x={0} y={-110 + i * 24} textAnchor="middle" fill={s.c} fontSize={20} fontWeight={900} fontFamily={IBM_ARABIC}>
                {s.t}
              </text>
              <text x={0} y={-82 + i * 24} textAnchor="middle" fill="#FFFFFF" fontSize={18} fontWeight={800} fontFamily={IBM_MONO}>
                {s.range}
              </text>
              <text x={0} y={135 - i * 18} textAnchor="middle" fill="#94A3B8" fontSize={14} fontFamily={IBM_ARABIC}>
                {s.sub}
              </text>
            </g>
          ))}

          {/* Moving PM Estimator */}
          <CartoonCharacter x={focusX} y={325} scale={0.78} role="pm" mood="focused" facing="right" holding="tablet" />

          <text x={600} y={440} textAnchor="middle" fill={PMP_THEME.warRoomText} fontSize={18} fontWeight={800} fontFamily={IBM_ARABIC}>
            أدق طريقة للتقدير هي التقدير التصاعدي (Bottom-Up) من حزم العمل — وأسرعها التناظري (Analogous)!
          </text>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
