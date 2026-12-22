import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { CartoonCharacter } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME } from '../../design/tokens';

export const Ch01ValuePentagon: React.FC = () => {
  const frame = useCurrentFrame();
  const expand = interpolate(frame, [15, 130], [0.25, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const active = Math.min(4, Math.floor(interpolate(frame, [100, 750], [0, 5], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })));

  const verts = [
    { x: 600, y: 78, lbl: 'العائد المالي', sub: 'NPV وزيادة الإيرادات', c: PMP_THEME.gold },
    { x: 930, y: 185, lbl: 'الكفاءة التشغيلية', sub: 'تقليل الأعطال والوقت', c: '#38BDF8' },
    { x: 830, y: 365, lbl: 'تجربة العميل', sub: 'رضا وولاء المستخدمين', c: PMP_THEME.emerald },
    { x: 370, y: 365, lbl: 'الاستدامة (ESG)', sub: 'خفض الكربون والهدر', c: '#4ADE80' },
    { x: 270, y: 185, lbl: 'الأثر المجتمعي', sub: 'السلامة والسمعة المؤسسية', c: '#A78BFA' },
  ];

  const polyPoints = verts
    .map((p) => `${600 + (p.x - 600) * expand},${230 + (p.y - 230) * expand}`)
    .join(' ');

  return (
    <ExecutiveBoardFrame
      title="أبعاد القيمة الخمسة في PMBOK 8 (Value Dimensions)"
      statusLabel="5 DIMENSIONS"
      statusColor={PMP_THEME.emerald}
      sheetLabel="PMP 1.2 // 02 / 06"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          {/* Outer Pentagon Web */}
          <polygon
            points="600,78 930,185 830,365 370,365 270,185"
            fill="none"
            stroke="#334155"
            strokeWidth={2}
            strokeDasharray="6,6"
          />
          {/* Expanding Emerald Value Polygon */}
          <polygon points={polyPoints} fill="rgba(16, 185, 129, 0.16)" stroke={PMP_THEME.emerald} strokeWidth={4} />

          {/* Center PM Holding Value Compass */}
          <CartoonCharacter x={600} y={248} scale={0.95} role="pm" mood="happy" facing="right" holding="tablet" />

          {/* 5 Illustrated Vertex Nodes */}
          {verts.map((v, i) => {
            const isAct = i === active;
            return (
              <g key={i} transform={`translate(${v.x}, ${v.y})`} opacity={isAct ? 1 : 0.65}>
                <circle
                  cx={0}
                  cy={0}
                  r={isAct ? 34 : 26}
                  fill="#0F172A"
                  stroke={v.c}
                  strokeWidth={isAct ? 4 : 2}
                />
                <text x={0} y={5} textAnchor="middle" fill={v.c} fontSize={14} fontWeight={900} fontFamily={IBM_MONO}>
                  0{i + 1}
                </text>
                {/* Label positioned cleanly outside vertex */}
                <text
                  x={i === 0 ? 0 : i === 1 || i === 2 ? 48 : -48}
                  y={i === 0 ? -42 : -4}
                  textAnchor={i === 0 ? 'middle' : i === 1 || i === 2 ? 'start' : 'end'}
                  fill={isAct ? v.c : '#FFFFFF'}
                  fontSize={20}
                  fontWeight={800}
                  fontFamily={IBM_ARABIC}
                >
                  {v.lbl}
                </text>
                <text
                  x={i === 0 ? 0 : i === 1 || i === 2 ? 48 : -48}
                  y={i === 0 ? -20 : 20}
                  textAnchor={i === 0 ? 'middle' : i === 1 || i === 2 ? 'start' : 'end'}
                  fill="#94A3B8"
                  fontSize={14}
                  fontFamily={IBM_ARABIC}
                >
                  {v.sub}
                </text>
              </g>
            );
          })}

          <text x={600} y={445} textAnchor="middle" fill={PMP_THEME.gold} fontSize={18} fontWeight={800} fontFamily={IBM_ARABIC}>
            القيمة الحقيقية لا تقاس بالمال فقط — بل بتوازن الأبعاد الخمسة معاً!
          </text>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
