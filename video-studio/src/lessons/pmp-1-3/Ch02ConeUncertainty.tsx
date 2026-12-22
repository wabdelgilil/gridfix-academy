import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { PmpDossierSheet } from '../../design/PmpDossierSheet';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch02ConeUncertainty: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const jeepProgress = interpolate(frame, [20, 260], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const jeepX = interpolate(jeepProgress, [0, 1], [150, 960]);
  const fogOpacity1 = interpolate(jeepProgress, [0, 0.35], [0.92, 0.15], { extrapolateRight: 'clamp' });
  const fogOpacity2 = interpolate(jeepProgress, [0.3, 0.7], [0.85, 0.1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const targetGlow = spring({ frame: frame - 220, fps, config: SPRING_CRISP });

  return (
    <PmpDossierSheet
      title="مخروط عدم اليقين (Cone of Uncertainty) والتفصيل التدريجي"
      sectionTag="PROGRESSIVE ELABORATION"
      sheetLabel="PMP 1.3 // 02 / 05"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          {/* Narrowing Canyon / Cone Funnel */}
          <polygon
            points="120,45 1030,195 1030,245 120,375"
            fill="rgba(6, 78, 59, 0.08)"
            stroke={PMP_THEME.emeraldDeep}
            strokeWidth={3}
          />

          {/* Canyon Road Centerline */}
          <line x1={120} y1={220} x2={1030} y2={220} stroke="#475569" strokeWidth={24} strokeLinecap="round" />
          <line x1={120} y1={220} x2={1030} y2={220} stroke="#FDE047" strokeWidth={3} strokeDasharray="16,12" />

          {/* Fog Clouds on the Left (High Uncertainty ±50%) */}
          <g opacity={fogOpacity1}>
            <ellipse cx={220} cy={125} rx={95} ry={42} fill="#CBD5E1" />
            <ellipse cx={180} cy={305} rx={85} ry={38} fill="#CBD5E1" />
            <text x={205} y={131} textAnchor="middle" fill="#475569" fontSize={18} fontWeight={800} fontFamily={IBM_ARABIC}>
              ضباب البداية (±50%)
            </text>
          </g>

          {/* Mid-stage Fog Clearing (±15%) */}
          <g opacity={fogOpacity2}>
            <ellipse cx={540} cy={155} rx={75} ry={28} fill="#E2E8F0" />
            <text x={540} y={160} textAnchor="middle" fill="#64748B" fontSize={15} fontWeight={700} fontFamily={IBM_ARABIC}>
              رؤية أوضح (±15%)
            </text>
          </g>

          {/* Milestone Signposts along the Highway */}
          {[
            { x: 170, lbl: '1. الفكرة', range: '50M – 150M', c: '#DC2626' },
            { x: 540, lbl: '2. الخطة', range: '85M – 115M', c: '#D97706' },
            { x: 880, lbl: '3. التنفيذ', range: '95M – 105M', c: PMP_THEME.emeraldDeep },
          ].map((m, i) => (
            <g key={i} transform={`translate(${m.x}, 290)`}>
              <line x1={0} y1={-45} x2={0} y2={0} stroke="#475569" strokeWidth={4} />
              <rect x={-72} y={0} width={144} height={54} rx={6} fill="#FFFFFF" stroke={m.c} strokeWidth={2.5} />
              <text x={0} y={22} textAnchor="middle" fill={m.c} fontSize={16} fontWeight={800} fontFamily={IBM_ARABIC}>
                {m.lbl}
              </text>
              <text x={0} y={42} textAnchor="middle" fill={PMP_THEME.inkMuted} fontSize={13} fontWeight={700} fontFamily={IBM_MONO}>
                {m.range}
              </text>
            </g>
          ))}

          {/* Project Jeep Driving Forward with Headlight Beam */}
          <g transform={`translate(${jeepX}, 206)`}>
            {/* Headlight Cone */}
            <polygon points="36,0 130,-32 130,32" fill="rgba(250, 204, 21, 0.25)" />
            {/* Jeep Body */}
            <rect x={-36} y={-20} width={72} height={28} rx={6} fill={PMP_THEME.emeraldDeep} stroke={PMP_THEME.gold} strokeWidth={2} />
            <rect x={-22} y={-34} width={40} height={16} rx={4} fill={PMP_THEME.emerald} />
            {/* Wheels */}
            <circle cx={-20} cy={10} r={9} fill="#0F172A" stroke="#CBD5E1" strokeWidth={2} />
            <circle cx={20} cy={10} r={9} fill="#0F172A" stroke="#CBD5E1" strokeWidth={2} />
          </g>

          {/* Clear Destination Building on Right (±5% Precision) */}
          <g transform={`translate(1085, 220) scale(${0.85 + 0.15 * targetGlow})`}>
            <circle cx={0} cy={0} r={58} fill="#ECFDF5" stroke={PMP_THEME.emeraldDeep} strokeWidth={3} />
            <rect x={-22} y={-26} width={44} height={48} rx={3} fill={PMP_THEME.emeraldDeep} />
            <rect x={-12} y={-16} width={10} height={10} fill="#BAE6FD" />
            <rect x={4} y={-16} width={10} height={10} fill="#BAE6FD" />
            <text x={0} y={40} textAnchor="middle" fill={PMP_THEME.emeraldDeep} fontSize={14} fontWeight={900} fontFamily={IBM_MONO}>
              ±5% EXACT
            </text>
          </g>

          {/* Bottom Summary */}
          <text x={600} y={435} textAnchor="middle" fill={PMP_THEME.ink} fontSize={19} fontWeight={800} fontFamily={IBM_ARABIC}>
            كلما تقدمنا وتوفرت البيانات (التفصيل التدريجي)، انقشع الضباب وضاق هامش الخطأ!
          </text>
        </svg>
      </div>
    </PmpDossierSheet>
  );
};
