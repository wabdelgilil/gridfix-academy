import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch01PhaseGates: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Ship sails through 3 gates across 900 frames, pausing briefly at Gate 1 & Gate 2
  const shipX = interpolate(
    frame,
    [0, 140, 230, 420, 520, 720, 840],
    [70, 235, 235, 515, 515, 795, 960],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );
  const shipBob = Math.sin(frame * 0.1) * 3;
  const waveShift = -(frame * 1.8) % 60;

  const g1Open = spring({ frame: frame - 190, fps, config: SPRING_CRISP });
  const g2Fix = frame > 430 && frame < 500;
  const g2Open = spring({ frame: frame - 495, fps, config: SPRING_CRISP });
  const g3Open = spring({ frame: frame - 690, fps, config: SPRING_CRISP });

  const gates = [
    { x: 320, lbl: 'Gate 1: الميثاق', sub: 'اعتماد الجدوى', open: g1Open, warn: false },
    { x: 600, lbl: 'Gate 2: الخطة', sub: 'فحص الجاهزية', open: g2Open, warn: g2Fix },
    { x: 880, lbl: 'Gate 3: التسليم', sub: 'قبول المخرج', open: g3Open, warn: false },
  ];

  return (
    <ExecutiveBoardFrame
      title="بوابات المرحلة (Phase Gates) — قرار المرور أو التصحيح أو الإيقاف"
      statusLabel="STAGE-GATE GOVERNANCE"
      statusColor={PMP_THEME.emerald}
      sheetLabel="PMP 1.3 // 01 / 05"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          {/* Night Harbor Sky & Stars */}
          <rect x={20} y={20} width={1160} height={360} rx={10} fill="#0B1320" stroke="#1E293B" strokeWidth={2} />

          {/* Canal Waterway */}
          <rect x={20} y={265} width={1160} height={115} fill="#0F2942" />
          <path
            d={`M ${20 + waveShift} 285 Q 50 277, 80 285 T 140 285 T 200 285 T 260 285 T 320 285 T 380 285 T 440 285 T 500 285 T 560 285 T 620 285 T 680 285 T 740 285 T 800 285 T 860 285 T 920 285 T 980 285 T 1040 285 T 1100 285 T 1160 285 T 1220 285`}
            fill="none"
            stroke="#38BDF8"
            strokeWidth={2.5}
            opacity={0.55}
          />

          {/* 3 Harbor Lock Gates + Control Towers + Inspectors */}
          {gates.map((g, idx) => {
            const armAngle = interpolate(g.open, [0, 1], [0, -72]);
            const lightColor = g.warn ? PMP_THEME.gold : g.open > 0.5 ? PMP_THEME.emerald : '#EF4444';
            return (
              <g key={idx} transform={`translate(${g.x}, 0)`}>
                {/* Control Tower */}
                <rect x={-26} y={115} width={52} height={150} fill="#1E293B" stroke="#475569" strokeWidth={2} />
                <rect x={-34} y={90} width={68} height={32} rx={4} fill="#334155" stroke={lightColor} strokeWidth={2} />
                {/* Inspector Silhouette inside Tower Window */}
                <circle cx={0} cy={104} r={7} fill="#FDE68A" />
                {/* Traffic Signal Light */}
                <circle cx={0} cy={62} r={14} fill={lightColor} />
                <text x={0} y={40} textAnchor="middle" fill={lightColor} fontSize={14} fontWeight={800} fontFamily={IBM_MONO}>
                  {g.warn ? 'MODIFY ↻' : g.open > 0.5 ? 'GO ✓' : 'HOLD ⏸'}
                </text>

                {/* Lifting Gate Barrier Arm */}
                <g transform={`translate(-10, 255) rotate(${armAngle})`}>
                  <rect x={-6} y={-110} width={12} height={110} rx={3} fill={lightColor} stroke="#0F172A" strokeWidth={1.5} />
                </g>

                {/* Gate Label */}
                <text x={0} y={348} textAnchor="middle" fill="#FFFFFF" fontSize={16} fontWeight={800} fontFamily={IBM_ARABIC}>
                  {g.lbl}
                </text>
                <text x={0} y={368} textAnchor="middle" fill="#94A3B8" fontSize={13} fontFamily={IBM_ARABIC}>
                  {g.sub}
                </text>
              </g>
            );
          })}

          {/* Project Cargo Ship Sailing Through */}
          <g transform={`translate(${shipX}, ${236 + shipBob})`}>
            {/* Hull */}
            <polygon points="-75,18 85,18 68,48 -58,48" fill={PMP_THEME.gold} stroke="#78350F" strokeWidth={2} />
            {/* Bridge Cabin */}
            <rect x={-48} y={-12} width={34} height={30} rx={3} fill="#E2E8F0" />
            <rect x={-42} y={-6} width={22} height={10} fill="#0284C7" />
            {/* 3 Deliverable Containers */}
            <rect x={-6} y={-4} width={26} height={22} rx={2} fill={PMP_THEME.emerald} stroke="#064E3B" strokeWidth={1.5} />
            <rect x={24} y={-4} width={26} height={22} rx={2} fill="#38BDF8" stroke="#0369A1" strokeWidth={1.5} />
            <rect x={54} y={-4} width={22} height={22} rx={2} fill={g2Fix ? '#EF4444' : PMP_THEME.emerald} stroke="#064E3B" strokeWidth={1.5} />
            <text x={5} y={38} textAnchor="middle" fill="#0F172A" fontSize={12} fontWeight={900} fontFamily={IBM_MONO}>
              PROJECT SHIP
            </text>
          </g>

          {/* Final Destination Pier */}
          <g transform="translate(1070, 220)">
            <rect x={-55} y={20} width={110} height={45} fill={PMP_THEME.emeraldDeep} stroke={PMP_THEME.emerald} strokeWidth={2} />
            <line x1={0} y1={-35} x2={0} y2={20} stroke={PMP_THEME.gold} strokeWidth={3} />
            <polygon points="0,-35 42,-22 0,-9" fill={PMP_THEME.emerald} />
            <text x={0} y={48} textAnchor="middle" fill="#FFF" fontSize={15} fontWeight={800} fontFamily={IBM_ARABIC}>
              الهدف النهائي
            </text>
          </g>

          {/* Bottom Summary Strip */}
          <text x={600} y={430} textAnchor="middle" fill={PMP_THEME.warRoomText} fontSize={19} fontWeight={800} fontFamily={IBM_ARABIC}>
            عند كل بوابة قرار حاسم: استمرار (Go) • تعديل وتصحيح (Modify) • أو إيقاف المشروع (Kill)
          </text>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
