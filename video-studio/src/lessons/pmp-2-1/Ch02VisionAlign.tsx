import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { PmpDossierSheet } from '../../design/PmpDossierSheet';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch02VisionAlign: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame: frame - 8, fps, config: SPRING_CRISP });
  const align = interpolate(frame, [25, 165], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const beamSweep = interpolate(frame, [15, 120], [0.1, 0.45], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const startAngles = [-42, 34, -26, 48];
  const shipColors = ['#0284C7', '#D97706', PMP_THEME.emeraldDeep, '#7C3AED'];

  return (
    <PmpDossierSheet
      title="توحيد بوصلة الفريق نحو الرؤية المشتركة"
      sectionTag="SHARED VISION"
      sheetLabel="PMP 2.1 // 02 / 05"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }} opacity={enter}>
          {/* Ocean Surface */}
          <rect x={30} y={240} width={1140} height={150} rx={10} fill="#E0F2FE" />
          <path d="M 30 240 Q 110 226, 190 240 T 350 240 T 510 240 T 670 240 T 830 240 T 990 240 T 1170 240" fill="none" stroke="#38BDF8" strokeWidth={3} />

          {/* RIGHT: VISION LIGHTHOUSE SHINING BEAM */}
          <g transform="translate(1035, 225)">
            {/* Lighthouse Beam Cone */}
            <polygon points="-25,-125 -880,-190 -880,145" fill={`rgba(245, 158, 11, ${beamSweep})`} />
            {/* Lighthouse Tower */}
            <polygon points="-32,125 -20,-105 20,-105 32,125" fill="#FFFFFF" stroke={PMP_THEME.emeraldDeep} strokeWidth={3} />
            <rect x={-24} y={-40} width={48} height={32} fill={PMP_THEME.emeraldDeep} />
            <rect x={-28} y={35} width={56} height={34} fill={PMP_THEME.emeraldDeep} />
            {/* Lantern Dome */}
            <rect x={-22} y={-142} width={44} height={37} rx={4} fill={PMP_THEME.gold} stroke="#78350F" strokeWidth={2.5} />
            <polygon points="-28,-142 0,-172 28,-142" fill={PMP_THEME.emeraldDeep} />
            <text x={0} y={-184} textAnchor="middle" fill={PMP_THEME.emeraldDeep} fontSize={18} fontWeight={900} fontFamily={IBM_ARABIC}>
              الرؤية المشتركة ★
            </text>
          </g>

          {/* 4 TEAM SAILBOATS ALIGNING TOWARD THE LIGHTHOUSE */}
          {startAngles.map((ang, i) => {
            const curAngle = ang * (1 - align);
            const shipX = interpolate(align, [0, 1], [150 + i * 35, 240 + i * 135]);
            const shipY = 125 + i * 74;
            return (
              <g key={i} transform={`translate(${shipX}, ${shipY}) rotate(${curAngle})`}>
                {/* Boat Hull */}
                <polygon points="-36,12 42,12 28,30 -24,30" fill={shipColors[i]} />
                {/* Sail */}
                <polygon points="-6,10 -6,-32 28,10" fill="#FFFFFF" stroke={shipColors[i]} strokeWidth={2} />
                {/* Wake Trail */}
                <line x1={-65} y1={24} x2={-38} y2={24} stroke="#38BDF8" strokeWidth={2.5} strokeDasharray="5,4" />
              </g>
            );
          })}

          {/* Bottom Callout */}
          <text x={600} y={432} textAnchor="middle" fill={PMP_THEME.ink} fontSize={19} fontWeight={800} fontFamily={IBM_ARABIC}>
            الرؤية المشتركة كالمنارة: توحّد اتجاه القوارب المتفرقة لتتحرك كقوة دفع واحدة!
          </text>
        </svg>
      </div>
    </PmpDossierSheet>
  );
};
