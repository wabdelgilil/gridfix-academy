import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { PmpDossierSheet } from '../../design/PmpDossierSheet';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch02BalanceScale: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame: frame - 8, fps, config: SPRING_CRISP });
  const tilt = interpolate(frame, [15, 95, 180], [-14, 10, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const isBalanced = frame >= 165;

  return (
    <PmpDossierSheet
      title="التوازن الذهبي للحوكمة: الرقابة مقابل تمكين الفريق"
      sectionTag="BALANCED GOVERNANCE"
      sheetLabel="PMP 1.5 // 04 / 05"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }} opacity={enter}>
          {/* Fulcrum Pedestal */}
          <polygon points="545,380 655,380 600,205" fill="#0F172A" stroke={PMP_THEME.emeraldDeep} strokeWidth={3} />
          <rect x={440} y={380} width={320} height={18} rx={4} fill={PMP_THEME.emeraldDeep} />

          {/* PM Balancing at Center */}
          <g transform="translate(600, 145)">
            <circle cx={0} cy={-24} r={16} fill="#FDE68A" stroke="#0F172A" strokeWidth={2} />
            <path d="M -18 26 L -12 -6 H 12 L 18 26 Z" fill={isBalanced ? PMP_THEME.emeraldDeep : '#D97706'} />
            <line x1={-48} y1={8} x2={48} y2={8} stroke="#FDE68A" strokeWidth={6} strokeLinecap="round" />
          </g>

          {/* Tilting Governance Beam */}
          <g transform={`translate(600, 205) rotate(${tilt})`}>
            <line x1={-370} y1={0} x2={370} y2={0} stroke={PMP_THEME.emeraldDeep} strokeWidth={10} strokeLinecap="round" />

            {/* Left Side: Control & Compliance (Heavy Padlock + Shield) */}
            <g transform="translate(-310, 0)">
              <line x1={0} y1={0} x2={-70} y2={95} stroke="#64748B" strokeWidth={2.5} />
              <line x1={0} y1={0} x2={70} y2={95} stroke="#64748B" strokeWidth={2.5} />
              <path d="M -95 95 H 95 L 75 130 H -75 Z" fill="#0284C7" />
              {/* Shield Icon */}
              <path d="M 0 18 L 32 32 V 64 C 32 82, 0 94, 0 94 C 0 94, -32 82, -32 64 V 32 Z" fill="#E0F2FE" stroke="#0284C7" strokeWidth={3} />
              <text x={0} y={64} textAnchor="middle" fill="#0369A1" fontSize={12} fontWeight={900} fontFamily={IBM_MONO}>
                AUDIT
              </text>
              <text x={0} y={156} textAnchor="middle" fill="#0369A1" fontSize={20} fontWeight={800} fontFamily={IBM_ARABIC}>
                الرقابة والامتثال
              </text>
            </g>

            {/* Right Side: Team Empowerment (Wings / Fast Rocket) */}
            <g transform="translate(310, 0)">
              <line x1={0} y1={0} x2={-70} y2={95} stroke="#64748B" strokeWidth={2.5} />
              <line x1={0} y1={0} x2={70} y2={95} stroke="#64748B" strokeWidth={2.5} />
              <path d="M -95 95 H 95 L 75 130 H -75 Z" fill={PMP_THEME.gold} />
              {/* Rocket / Speed Wing */}
              <path d="M 0 18 C 20 38, 20 68, 12 92 H -12 C -20 68, -20 38, 0 18 Z" fill="#FEF3C7" stroke="#D97706" strokeWidth={3} />
              <circle cx={0} cy={54} r={7} fill="#D97706" />
              <text x={0} y={156} textAnchor="middle" fill="#B45309" fontSize={20} fontWeight={800} fontFamily={IBM_ARABIC}>
                تمكين الفريق والمرونة
              </text>
            </g>
          </g>

          {/* Status Pill */}
          <rect x={440} y={44} width={320} height={38} rx={19} fill={isBalanced ? PMP_THEME.emeraldDeep : '#FEF3C7'} stroke={isBalanced ? PMP_THEME.emerald : PMP_THEME.gold} strokeWidth={2} />
          <text x={600} y={69} textAnchor="middle" fill={isBalanced ? '#FFFFFF' : '#92400E'} fontSize={16} fontWeight={800} fontFamily={IBM_ARABIC}>
            {isBalanced ? 'توازن مثالي: حوكمة رشيقة ✓' : 'جاري الموازنة بين الرقابة والسرعة...'}
          </text>

          {/* Bottom Golden Rule */}
          <text x={600} y={435} textAnchor="middle" fill={PMP_THEME.ink} fontSize={19} fontWeight={800} fontFamily={IBM_ARABIC}>
            لا فوضى بلا رقابة، ولا بيروقراطية تشلّ الفريق — التكييف يحفظ التوازن!
          </text>
        </svg>
      </div>
    </PmpDossierSheet>
  );
};
