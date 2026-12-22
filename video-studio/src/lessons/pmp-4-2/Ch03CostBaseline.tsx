import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME } from '../../design/tokens';

export const Ch03CostBaseline: React.FC = () => {
  const frame = useCurrentFrame();
  const draw = interpolate(frame, [20, 220], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <ExecutiveBoardFrame
      title="منحنى التكلفة المرجعي (S-Curve) ومتطلبات التمويل الدورية"
      statusLabel="COST BASELINE & FUNDING"
      statusColor={PMP_THEME.goldBright}
      sheetLabel="PMP 4.2 // 03 / 04"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          {/* Grid & Axes */}
          <line x1={120} y1={375} x2={1080} y2={375} stroke="#475569" strokeWidth={3} />
          <line x1={120} y1={55} x2={120} y2={375} stroke="#475569" strokeWidth={3} />
          {[135, 215, 295].map((gy) => (
            <line key={gy} x1={120} y1={gy} x2={1080} y2={gy} stroke="#1E293B" strokeWidth={1.5} />
          ))}

          {/* Stepped Funding Requirements Tranches */}
          <path
            d="M 120 300 H 380 V 220 H 680 V 140 H 980 V 75 H 1050"
            fill="none"
            stroke={PMP_THEME.gold}
            strokeWidth={4}
            strokeDasharray="10,6"
            opacity={0.9}
          />
          <text x={300} y={285} fill={PMP_THEME.gold} fontSize={14} fontWeight={800} fontFamily={IBM_MONO}>
            TRANCHE 1
          </text>
          <text x={580} y={205} fill={PMP_THEME.gold} fontSize={14} fontWeight={800} fontFamily={IBM_MONO}>
            TRANCHE 2
          </text>
          <text x={880} y={125} fill={PMP_THEME.gold} fontSize={14} fontWeight={800} fontFamily={IBM_MONO}>
            TRANCHE 3 (+MGMT RESERVE)
          </text>

          {/* Smooth Cumulative S-Curve (Cost Baseline) */}
          <path
            d="M 120 370 C 320 365, 480 280, 620 205 C 760 130, 900 105, 1050 98"
            fill="none"
            stroke={PMP_THEME.emerald}
            strokeWidth={6}
            strokeDasharray="1200"
            strokeDashoffset={1200 * (1 - draw)}
          />

          {/* Legend */}
          <rect x={165} y={70} width={330} height={74} rx={8} fill="#0F172A" stroke="#334155" strokeWidth={2} />
          <line x1={185} y1={95} x2={225} y2={95} stroke={PMP_THEME.emerald} strokeWidth={5} />
          <text x={240} y={100} fill={PMP_THEME.emerald} fontSize={16} fontWeight={800} fontFamily={IBM_ARABIC}>
            خط أساس التكلفة (S-Curve)
          </text>
          <line x1={185} y1={124} x2={225} y2={124} stroke={PMP_THEME.gold} strokeWidth={4} strokeDasharray="6,4" />
          <text x={240} y={129} fill={PMP_THEME.gold} fontSize={16} fontWeight={800} fontFamily={IBM_ARABIC}>
            دفعات التمويل (Funding Steps)
          </text>

          <text x={600} y={435} textAnchor="middle" fill={PMP_THEME.warRoomText} fontSize={18} fontWeight={800} fontFamily={IBM_ARABIC}>
            الفجوة بين الدفعات المخططة وخط الأساس تمثّل احتياطي الإدارة والسيولة المطلوبة!
          </text>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
