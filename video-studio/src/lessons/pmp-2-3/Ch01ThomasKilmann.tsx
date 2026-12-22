import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME } from '../../design/tokens';

export const Ch01ThomasKilmann: React.FC = () => {
  const frame = useCurrentFrame();
  const active = Math.min(4, Math.floor(interpolate(frame, [0, 500], [0, 5], { extrapolateRight: 'clamp' })));

  return (
    <ExecutiveBoardFrame
      title="نموذج توماس-كيلمان (5 أساليب لحل الصراع)"
      statusLabel="CONFLICT RESOLUTION"
      statusColor={PMP_THEME.emerald}
      sheetLabel="PMP 2.3 // 02 / 05"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          {/* 2D Axes: Assertiveness (Y) & Cooperativeness (X) */}
          <line x1={120} y1={395} x2={1120} y2={395} stroke="#475569" strokeWidth={3} />
          <line x1={120} y1={40} x2={120} y2={395} stroke="#475569" strokeWidth={3} />
          <text x={620} y={435} textAnchor="middle" fill="#94A3B8" fontSize={17} fontWeight={800} fontFamily={IBM_ARABIC}>
            الاهتمام بالآخرين / التعاون (Cooperativeness) →
          </text>
          <text x={72} y={220} textAnchor="middle" fill="#94A3B8" fontSize={16} fontWeight={800} fontFamily={IBM_ARABIC} transform="rotate(-90 72 220)">
            الحزم / الاهتمام بالذات (Assertiveness) →
          </text>

          {/* 1. COLLABORATE (TOP-RIGHT): TWO CHARACTERS BUILDING A BRIDGE (WIN-WIN) */}
          <g transform="translate(960, 105)" opacity={active === 0 ? 1 : 0.45}>
            <circle cx={0} cy={0} r={78} fill={active === 0 ? 'rgba(16, 185, 129, 0.16)' : 'rgba(15, 23, 42, 0.5)'} stroke={PMP_THEME.emerald} strokeWidth={active === 0 ? 4 : 1.5} />
            {/* Bridge & Two Hands */}
            <path d="M -38 8 Q 0 -22, 38 8" fill="none" stroke={PMP_THEME.gold} strokeWidth={4} />
            <circle cx={-34} cy={-16} r={10} fill="#FDE68A" />
            <circle cx={34} cy={-16} r={10} fill="#FDE68A" />
            <text x={0} y={42} textAnchor="middle" fill={PMP_THEME.emerald} fontSize={18} fontWeight={900} fontFamily={IBM_ARABIC}>
              التعاون (Collaborate)
            </text>
            <text x={0} y={62} textAnchor="middle" fill="#A7F3D0" fontSize={13} fontFamily={IBM_MONO}>
              WIN - WIN ★
            </text>
          </g>

          {/* 2. COMPROMISE (CENTER): SPLITTING 50/50 */}
          <g transform="translate(600, 215)" opacity={active === 1 ? 1 : 0.45}>
            <circle cx={0} cy={0} r={72} fill={active === 1 ? 'rgba(56, 189, 248, 0.16)' : 'rgba(15, 23, 42, 0.5)'} stroke="#38BDF8" strokeWidth={active === 1 ? 4 : 1.5} />
            <path d="M -4 -30 A 26 26 0 0 0 -4 14 Z" fill="#38BDF8" />
            <path d="M 4 -30 A 26 26 0 0 1 4 14 Z" fill={PMP_THEME.gold} />
            <text x={0} y={40} textAnchor="middle" fill="#38BDF8" fontSize={18} fontWeight={900} fontFamily={IBM_ARABIC}>
              التسوية (Compromise)
            </text>
            <text x={0} y={60} textAnchor="middle" fill="#CBD5E1" fontSize={13} fontFamily={IBM_MONO}>
              50% / 50%
            </text>
          </g>

          {/* 3. SMOOTH (BOTTOM-RIGHT): OLIVE BRANCH & HANDSHAKE */}
          <g transform="translate(960, 315)" opacity={active === 2 ? 1 : 0.45}>
            <circle cx={0} cy={0} r={72} fill={active === 2 ? 'rgba(245, 158, 11, 0.16)' : 'rgba(15, 23, 42, 0.5)'} stroke={PMP_THEME.gold} strokeWidth={active === 2 ? 4 : 1.5} />
            <path d="M -26 4 Q 0 -24, 26 -16" fill="none" stroke={PMP_THEME.emerald} strokeWidth={3} />
            <ellipse cx={-6} cy={-12} rx={8} ry={4} fill={PMP_THEME.emerald} />
            <ellipse cx={12} cy={-20} rx={8} ry={4} fill={PMP_THEME.emerald} />
            <text x={0} y={36} textAnchor="middle" fill={PMP_THEME.gold} fontSize={18} fontWeight={900} fontFamily={IBM_ARABIC}>
              التهدئة (Smooth)
            </text>
            <text x={0} y={56} textAnchor="middle" fill="#FDE68A" fontSize={13} fontFamily={IBM_ARABIC}>
              حفظ الود مؤقتاً
            </text>
          </g>

          {/* 4. FORCE (TOP-LEFT): EMERGENCY SIREN & COMMAND */}
          <g transform="translate(260, 105)" opacity={active === 3 ? 1 : 0.45}>
            <circle cx={0} cy={0} r={72} fill={active === 3 ? 'rgba(239, 68, 68, 0.18)' : 'rgba(15, 23, 42, 0.5)'} stroke="#EF4444" strokeWidth={active === 3 ? 4 : 1.5} />
            <path d="M -18 8 L -12 -22 C -10 -32, 10 -32, 12 -22 L 18 8 Z" fill="#EF4444" />
            <text x={0} y={36} textAnchor="middle" fill="#EF4444" fontSize={18} fontWeight={900} fontFamily={IBM_ARABIC}>
              الحسم (Force)
            </text>
            <text x={0} y={56} textAnchor="middle" fill="#FCA5A5" fontSize={13} fontFamily={IBM_ARABIC}>
              طوارئ / سلامة فقط
            </text>
          </g>

          {/* 5. WITHDRAW (BOTTOM-LEFT): WALKING AWAY TO COOL DOWN */}
          <g transform="translate(260, 315)" opacity={active === 4 ? 1 : 0.45}>
            <circle cx={0} cy={0} r={72} fill={active === 4 ? 'rgba(148, 163, 184, 0.18)' : 'rgba(15, 23, 42, 0.5)'} stroke="#94A3B8" strokeWidth={active === 4 ? 4 : 1.5} />
            <circle cx={-12} cy={-20} r={9} fill="#CBD5E1" />
            <path d="M -22 8 L -16 -8 H -8 L -2 8 Z" fill="#64748B" />
            <path d="M 8 -8 H 30" stroke="#94A3B8" strokeWidth={3} strokeDasharray="4,3" />
            <polygon points="30,-14 40,-8 30,-2" fill="#94A3B8" />
            <text x={0} y={36} textAnchor="middle" fill="#CBD5E1" fontSize={18} fontWeight={900} fontFamily={IBM_ARABIC}>
              التجنب (Withdraw)
            </text>
            <text x={0} y={56} textAnchor="middle" fill="#94A3B8" fontSize={13} fontFamily={IBM_ARABIC}>
              انسحاب للتهدئة المؤقتة
            </text>
          </g>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
