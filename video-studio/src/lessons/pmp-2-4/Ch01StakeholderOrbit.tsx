import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch01StakeholderOrbit: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const centerEnter = spring({ frame: frame - 6, fps, config: SPRING_CRISP });
  const n1 = spring({ frame: frame - 18, fps, config: SPRING_CRISP });
  const n2 = spring({ frame: frame - 30, fps, config: SPRING_CRISP });
  const n3 = spring({ frame: frame - 42, fps, config: SPRING_CRISP });
  const n4 = spring({ frame: frame - 54, fps, config: SPRING_CRISP });
  const orbitRot = (frame * 0.35) % 360;

  return (
    <ExecutiveBoardFrame
      title="من هم أصحاب المصلحة؟ كل من يؤثر أو يتأثر بالمشروع"
      statusLabel="STAKEHOLDER RADAR"
      statusColor={PMP_THEME.emerald}
      sheetLabel="PMP 2.4 // 01 / 05"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          {/* RADAR ORBIT RINGS */}
          <circle cx={600} cy={235} r={195} fill="none" stroke="#1E293B" strokeWidth={2} strokeDasharray="8,8" />
          <g transform={`translate(600, 235) rotate(${orbitRot})`}>
            <circle cx={0} cy={0} r={140} fill="none" stroke={PMP_THEME.emerald} strokeWidth={1.5} strokeDasharray="12,10" opacity={0.45} />
          </g>

          {/* CENTER: MINIATURE PROJECT SITE (BUILDING + CRANE) */}
          <g opacity={centerEnter} transform="translate(600, 235)">
            <circle cx={0} cy={0} r={82} fill={PMP_THEME.emeraldDeep} stroke={PMP_THEME.emerald} strokeWidth={3.5} />
            {/* Crane & Building */}
            <rect x={-32} y={-10} width={34} height={44} rx={3} fill="#0F172A" stroke={PMP_THEME.gold} strokeWidth={2} />
            <line x1={18} y1={34} x2={18} y2={-38} stroke={PMP_THEME.gold} strokeWidth={4} />
            <line x1={-12} y1={-34} x2={44} y2={-34} stroke={PMP_THEME.gold} strokeWidth={3.5} />
            <line x1={34} y1={-34} x2={34} y2={-10} stroke="#CBD5E1" strokeWidth={2} />
            <text x={0} y={56} textAnchor="middle" fill="#FFFFFF" fontSize={16} fontWeight={800} fontFamily={IBM_ARABIC}>
              المشروع
            </text>
          </g>

          {/* 1. TOP-LEFT: SPONSOR & FINANCE */}
          <g opacity={n1}>
            <line x1={525} y1={195} x2={340} y2={120} stroke={PMP_THEME.gold} strokeWidth={2.5} strokeDasharray="6,4" />
            <g transform="translate(230, 105)">
              <circle cx={0} cy={-30} r={18} fill="#FDE68A" stroke={PMP_THEME.gold} strokeWidth={2.5} />
              <path d="M -22 20 L -15 -10 H 15 L 22 20 Z" fill="#1E293B" stroke={PMP_THEME.gold} strokeWidth={2} />
              {/* Funding Coin Stack */}
              <ellipse cx={42} cy={4} rx={14} ry={5} fill={PMP_THEME.gold} />
              <ellipse cx={42} cy={12} rx={14} ry={5} fill="#D97706" />
              <text x={0} y={48} textAnchor="middle" fill={PMP_THEME.gold} fontSize={19} fontWeight={800} fontFamily={IBM_ARABIC}>
                الراعي والإدارة المالية
              </text>
              <text x={0} y={70} textAnchor="middle" fill="#94A3B8" fontSize={13} fontFamily={IBM_MONO}>
                FUNDING &amp; AUTHORITY
              </text>
            </g>
          </g>

          {/* 2. TOP-RIGHT: CUSTOMERS & END USERS */}
          <g opacity={n2}>
            <line x1={675} y1={195} x2={860} y2={120} stroke={PMP_THEME.emerald} strokeWidth={2.5} strokeDasharray="6,4" />
            <g transform="translate(970, 105)">
              <circle cx={-16} cy={-30} r={16} fill="#FDE68A" stroke={PMP_THEME.emerald} strokeWidth={2} />
              <path d="M -34 18 L -28 -10 H -4 L 2 18 Z" fill={PMP_THEME.emerald} />
              <circle cx={20} cy={-26} r={14} fill="#FDE68A" stroke="#38BDF8" strokeWidth={2} />
              <path d="M 4 18 L 10 -8 H 30 L 36 18 Z" fill="#0284C7" />
              <text x={0} y={48} textAnchor="middle" fill={PMP_THEME.emerald} fontSize={19} fontWeight={800} fontFamily={IBM_ARABIC}>
                العملاء والمستخدمون
              </text>
              <text x={0} y={70} textAnchor="middle" fill="#94A3B8" fontSize={13} fontFamily={IBM_MONO}>
                VALUE RECIPIENTS
              </text>
            </g>
          </g>

          {/* 3. BOTTOM-LEFT: REGULATORS & SAFETY */}
          <g opacity={n3}>
            <line x1={525} y1={275} x2={340} y2={345} stroke="#EF4444" strokeWidth={2.5} strokeDasharray="6,4" />
            <g transform="translate(230, 345)">
              <circle cx={0} cy={-30} r={18} fill="#FDE68A" stroke="#EF4444" strokeWidth={2.5} />
              <path d="M -22 20 L -15 -10 H 15 L 22 20 Z" fill="#7F1D1D" />
              {/* Shield */}
              <path d="M 42 -26 L 58 -18 V 0 C 58 10, 42 18, 42 18 C 42 18, 26 10, 26 0 V -18 Z" fill="#EF4444" />
              <text x={0} y={48} textAnchor="middle" fill="#FCA5A5" fontSize={19} fontWeight={800} fontFamily={IBM_ARABIC}>
                الجهات التنظيمية والسلامة
              </text>
              <text x={0} y={70} textAnchor="middle" fill="#94A3B8" fontSize={13} fontFamily={IBM_MONO}>
                COMPLIANCE &amp; PERMITS
              </text>
            </g>
          </g>

          {/* 4. BOTTOM-RIGHT: SUPPLIERS & OPERATIONS */}
          <g opacity={n4}>
            <line x1={675} y1={275} x2={860} y2={345} stroke="#38BDF8" strokeWidth={2.5} strokeDasharray="6,4" />
            <g transform="translate(970, 345)">
              {/* Delivery Truck */}
              <rect x={-48} y={-28} width={56} height={34} rx={4} fill="#0284C7" />
              <path d="M 8 -14 H 32 L 42 6 H 8 Z" fill="#38BDF8" />
              <circle cx={-30} cy={10} r={8} fill="#0F172A" stroke="#CBD5E1" strokeWidth={2} />
              <circle cx={24} cy={10} r={8} fill="#0F172A" stroke="#CBD5E1" strokeWidth={2} />
              <text x={0} y={48} textAnchor="middle" fill="#38BDF8" fontSize={19} fontWeight={800} fontFamily={IBM_ARABIC}>
                الموردون وفرق التشغيل
              </text>
              <text x={0} y={70} textAnchor="middle" fill="#94A3B8" fontSize={13} fontFamily={IBM_MONO}>
                SUPPLY CHAIN &amp; OPS
              </text>
            </g>
          </g>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
