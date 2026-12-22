import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { CartoonCharacter } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME } from '../../design/tokens';

export const Ch01EngagementBridge: React.FC = () => {
  const frame = useCurrentFrame();
  const move = interpolate(frame, [25, 280], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const charX = interpolate(move, [0, 1], [160, 1020]);
  const charY = interpolate(move, [0, 0.25, 0.5, 0.75, 1], [244, 214, 184, 154, 124]);

  const pillars = [
    { x: 160, y: 310, lbl: 'Unaware', ar: 'غير مدرك', c: '#64748B' },
    { x: 375, y: 280, lbl: 'Resistant', ar: 'مقاوم', c: '#EF4444' },
    { x: 590, y: 250, lbl: 'Neutral', ar: 'محايد', c: PMP_THEME.gold },
    { x: 805, y: 220, lbl: 'Supportive', ar: 'داعم', c: PMP_THEME.emerald },
    { x: 1020, y: 190, lbl: 'Leading', ar: 'قائد للتغيير', c: '#38BDF8' },
  ];

  const mood = move < 0.3 ? 'angry' : move < 0.6 ? 'worried' : 'happy';

  return (
    <ExecutiveBoardFrame
      title="مصفوفة تقييم الإشراك — تحويل المقاوم إلى داعم"
      statusLabel="EXPECTATION ALIGNMENT"
      statusColor={PMP_THEME.emerald}
      sheetLabel="PMP 2.5 // 01 / 05"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <path d="M 160 310 L 375 280 L 590 250 L 805 220 L 1020 190" fill="none" stroke="#334155" strokeWidth={12} strokeLinecap="round" />

          {pillars.map((p, idx) => (
            <g key={idx} transform={`translate(${p.x}, ${p.y})`}>
              <rect x={-55} y={0} width={110} height={415 - p.y} rx={4} fill="#1E293B" stroke={p.c} strokeWidth={2.5} />
              <circle cx={0} cy={24} r={16} fill="#0F172A" stroke={p.c} strokeWidth={2} />
              <text x={0} y={29} textAnchor="middle" fill={p.c} fontSize={13} fontWeight={900} fontFamily={IBM_MONO}>
                {idx + 1}
              </text>
              <text x={0} y={62} textAnchor="middle" fill="#FFFFFF" fontSize={17} fontWeight={800} fontFamily={IBM_ARABIC}>
                {p.ar}
              </text>
              <text x={0} y={84} textAnchor="middle" fill={p.c} fontSize={12} fontWeight={700} fontFamily={IBM_MONO}>
                {p.lbl.toUpperCase()}
              </text>
            </g>
          ))}

          {/* Detailed Stakeholder Walking Across the Bridge */}
          <CartoonCharacter x={charX} y={charY} scale={0.92} role="stakeholder" mood={mood} facing="right" holding="tablet" />

          <g transform={`translate(${charX}, ${charY - 95})`}>
            <rect x={-46} y={-14} width={92} height={26} rx={13} fill={move > 0.6 ? PMP_THEME.emerald : PMP_THEME.gold} />
            <text x={0} y={4} textAnchor="middle" fill="#0F172A" fontSize={13} fontWeight={900} fontFamily={IBM_MONO}>
              C → D
            </text>
          </g>

          <text x={600} y={448} textAnchor="middle" fill={PMP_THEME.warRoomText} fontSize={18} fontWeight={800} fontFamily={IBM_ARABIC}>
            الفجوة بين الوضع الحالي (C) والمطلوب (D) تُغلق بالحوار المبكر وتجارب القبول (Demos)!
          </text>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
