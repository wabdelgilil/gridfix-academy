import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { PMP_THEME } from '../../design/tokens';

export const Ch01ProjVsOps: React.FC = () => {
  const frame = useCurrentFrame();

  const floor1 = interpolate(frame, [15, 60], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const floor2 = interpolate(frame, [65, 115], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const floor3 = interpolate(frame, [120, 170], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const roofFlag = interpolate(frame, [175, 210], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const craneSwing = Math.sin(frame * 0.045) * 18;
  const hookDrop = floor3 < 1 ? 88 + Math.sin(frame * 0.08) * 12 : 42;

  const beltOffset = (frame * 3) % 36;
  const boxShift = (frame * 2.4) % 260;
  const smokePhase = (frame % 75) / 75;
  const gearRot = (frame * 2.5) % 360;

  return (
    <ExecutiveBoardFrame
      title="ما الفرق البصري بين المشروع (Project) والعمليات (Operations)؟"
      statusLabel="VISUAL STORY"
      statusColor={PMP_THEME.emerald}
      sheetLabel="SCENE 01 / 05"
    >
      <div style={{ flex: 1, display: 'flex', padding: '22px 36px', gap: 28 }}>
        {/* RIGHT HALF (RTL): PROJECT = Tower Crane + Engineers + Rising 3D-Shaded Building */}
        <div
          style={{
            flex: 1,
            border: `2px solid ${PMP_THEME.emerald}`,
            backgroundColor: PMP_THEME.warRoomPanel,
            display: 'flex',
            flexDirection: 'column',
            padding: 20,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 26, fontWeight: 900, color: PMP_THEME.emerald }}>
              المشروع (Project)
            </span>
            <span style={{ fontSize: 16, fontWeight: 700, color: PMP_THEME.goldBright }}>
              بداية ونهاية ← منتج فريد
            </span>
          </div>

          <svg viewBox="0 0 560 400" style={{ width: '100%', flex: 1, direction: 'ltr' }}>
            <defs>
              <linearGradient id="bldgGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#065F46" />
                <stop offset="75%" stopColor="#047857" />
                <stop offset="100%" stopColor="#022C22" />
              </linearGradient>
              <linearGradient id="glassGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#7DD3FC" />
                <stop offset="100%" stopColor="#0284C7" />
              </linearGradient>
            </defs>

            {/* Site Ground + Curb */}
            <rect x="20" y="340" width="520" height="18" fill="#1E293B" />
            <rect x="20" y="336" width="520" height="4" fill="#334155" />

            {/* Tower Crane with Lattice Truss */}
            <rect x="76" y="64" width="20" height="272" fill="none" stroke="#F59E0B" strokeWidth="3" />
            {[80, 120, 160, 200, 240, 280, 320].map((ly) => (
              <line key={ly} x1="76" y1={ly} x2="96" y2={ly - 30} stroke="#D97706" strokeWidth="2" />
            ))}
            {/* Crane Jib */}
            <rect x="34" y="54" width="340" height="12" fill="#F59E0B" />
            <polygon points="74,54 98,54 86,24" fill="#B45309" />
            <line x1="86" y1="24" x2="355" y2="54" stroke="#FBBF24" strokeWidth="2" />
            <line x1="86" y1="24" x2="38" y2="54" stroke="#FBBF24" strokeWidth="2" />
            <rect x="32" y="66" width="34" height="22" fill="#475569" stroke="#64748B" strokeWidth="1.5" />

            {/* Moving Trolley, Hook & Steel Beam */}
            <g transform={`translate(${245 + craneSwing}, 66)`}>
              <rect x="-14" y="0" width="28" height="10" fill="#E2E8F0" />
              <line x1="0" y1="10" x2="0" y2={hookDrop} stroke="#CBD5E1" strokeWidth="2.5" />
              <path
                d={`M -5 ${hookDrop} Q 0 ${hookDrop + 12} 6 ${hookDrop + 6}`}
                fill="none"
                stroke="#F59E0B"
                strokeWidth="3.5"
              />
              {floor3 < 1 && (
                <g transform={`translate(-38, ${hookDrop + 12})`}>
                  <rect width="76" height="14" fill="#10B981" stroke="#A7F3D0" strokeWidth="1.5" />
                </g>
              )}
            </g>

            {/* Building Floors Rising with 3D Depth Shadow */}
            {[
              { prog: floor1, y: 272 },
              { prog: floor2, y: 207 },
              { prog: floor3, y: 142 },
            ].map((fl, idx) => (
              <g key={idx} opacity={fl.prog} transform={`translate(0, ${(1 - fl.prog) * 24})`}>
                <rect x="205" y={fl.y} width="196" height="65" fill="url(#bldgGrad)" stroke="#10B981" strokeWidth="2" />
                {/* 3D Side Shadow Wing */}
                <polygon
                  points={`401,${fl.y} 418,${fl.y + 8} 418,${fl.y + 73} 401,${fl.y + 65}`}
                  fill="#022C22"
                />
                {[224, 268, 312, 356].map((wx) => (
                  <g key={wx}>
                    <rect x={wx} y={fl.y + 16} width="24" height="30" fill="url(#glassGrad)" rx="2" />
                    <line x1={wx + 4} y1={fl.y + 20} x2={wx + 12} y2={fl.y + 38} stroke="#E0F2FE" strokeWidth="1.5" opacity="0.65" />
                  </g>
                ))}
              </g>
            ))}

            {/* Ground Entrance Door */}
            {floor1 > 0.6 && (
              <rect x="285" y="305" width="36" height="31" fill="#0F172A" stroke="#F59E0B" strokeWidth="2" />
            )}

            {/* Completion Flag */}
            <g opacity={roofFlag}>
              <line x1="303" y1="142" x2="303" y2="90" stroke="#F8FAFC" strokeWidth="4" />
              <polygon points="305,92 362,107 305,122" fill="#10B981" />
            </g>

            {/* Engineers in Safety Vests & Hardhats */}
            {[
              { x: 145, shirt: '#0284C7', vest: '#F59E0B' },
              { x: 445, shirt: '#10B981', vest: '#FBBF24' },
            ].map((eng) => (
              <g key={eng.x} transform={`translate(${eng.x}, 278)`}>
                <ellipse cx="16" cy="58" rx="14" ry="4" fill="rgba(0,0,0,0.4)" />
                <rect x="8" y="42" width="6" height="16" fill="#334155" />
                <rect x="18" y="42" width="6" height="16" fill="#334155" />
                <rect x="5" y="22" width="22" height="22" rx="4" fill={eng.shirt} />
                <rect x="8" y="22" width="16" height="20" fill={eng.vest} opacity="0.85" />
                <circle cx="16" cy="12" r="9" fill="#FDE68A" />
                <path d="M 5 10 A 11 11 0 0 1 27 10 Z" fill="#F59E0B" />
                <rect x="3" y="9" width="26" height="3" fill="#D97706" />
              </g>
            ))}
          </svg>

          <div style={{ fontSize: 18, fontWeight: 700, color: PMP_THEME.warRoomText, textAlign: 'center' }}>
            فريق يبني مبنى جديداً — وعندما يكتمل، يتوقف المشروع!
          </div>
        </div>

        {/* LEFT HALF: OPERATIONS = Detailed Continuous Factory */}
        <div
          style={{
            flex: 1,
            border: `2px solid ${PMP_THEME.goldBright}`,
            backgroundColor: PMP_THEME.warRoomPanel,
            display: 'flex',
            flexDirection: 'column',
            padding: 20,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 26, fontWeight: 900, color: PMP_THEME.goldBright }}>
              العمليات (Operations)
            </span>
            <span style={{ fontSize: 16, fontWeight: 700, color: '#38BDF8' }}>
              مستمرة للأبد ← نفس المنتج
            </span>
          </div>

          <svg viewBox="0 0 560 400" style={{ width: '100%', flex: 1, direction: 'ltr' }}>
            <rect x="20" y="340" width="520" height="18" fill="#1E293B" />
            <rect x="20" y="336" width="520" height="4" fill="#334155" />

            {/* Smokestacks (moved lower so smoke never clips at top) */}
            <rect x="86" y="76" width="24" height="58" fill="#475569" stroke="#64748B" strokeWidth="1.5" />
            <rect x="146" y="76" width="24" height="58" fill="#475569" stroke="#64748B" strokeWidth="1.5" />
            <rect x="82" y="72" width="32" height="6" fill="#94A3B8" />
            <rect x="142" y="72" width="32" height="6" fill="#94A3B8" />

            {/* Rising Steam Puffs (bounded cleanly y=20..70) */}
            {[98, 158].map((sx, idx) => (
              <g key={sx} opacity={Math.sin(smokePhase * Math.PI)}>
                <circle cx={sx + idx * 3} cy={62 - smokePhase * 34} r={8 + smokePhase * 5} fill="#94A3B8" />
                <circle cx={sx + 10} cy={46 - smokePhase * 28} r={10 + smokePhase * 6} fill="#CBD5E1" />
              </g>
            ))}

            {/* Factory Main Hall + Sawtooth Roof */}
            <rect x="56" y="144" width="186" height="192" fill="#1E293B" stroke="#475569" strokeWidth="2.5" />
            <polygon points="56,144 118,106 118,144 180,106 180,144 242,106 242,144" fill="#334155" stroke="#475569" strokeWidth="2" />

            {/* Rotating Gears inside Cutaway */}
            <circle cx="149" cy="222" r="50" fill="#0F172A" stroke="#334155" strokeWidth="2" />
            <g transform={`translate(149, 222) rotate(${gearRot})`}>
              <circle cx="0" cy="0" r="32" fill="none" stroke="#F59E0B" strokeWidth="9" strokeDasharray="13 8" />
              <circle cx="0" cy="0" r="14" fill="#1E293B" stroke="#FBBF24" strokeWidth="3" />
            </g>

            {/* Conveyor Belt + Rollers */}
            <rect x="242" y="290" width="286" height="24" rx="12" fill="#334155" stroke="#64748B" strokeWidth="2" />
            {[262, 322, 382, 442, 502].map((rx) => (
              <circle key={rx} cx={rx} cy="302" r="6" fill="#94A3B8" />
            ))}
            <line
              x1="258"
              y1="292"
              x2="516"
              y2="292"
              stroke="#F59E0B"
              strokeWidth="4"
              strokeDasharray="10 10"
              strokeDashoffset={-beltOffset}
            />

            {/* 3D-Shaded Identical Boxes Moving Continuously */}
            {[0, 86, 172].map((offset) => {
              const bx = 250 + ((boxShift + offset) % 258);
              return (
                <g key={offset} transform={`translate(${bx}, 244)`}>
                  <rect width="42" height="42" fill="#F59E0B" stroke="#78350F" strokeWidth="2" />
                  <polygon points="42,0 50,-6 50,36 42,42" fill="#B45309" />
                  <polygon points="0,0 8,-6 50,-6 42,0" fill="#FCD34D" />
                  <rect x="16" y="0" width="10" height="16" fill="#FEF3C7" opacity="0.85" />
                </g>
              );
            })}
          </svg>

          <div style={{ fontSize: 18, fontWeight: 700, color: PMP_THEME.warRoomText, textAlign: 'center' }}>
            خط إنتاج يعمل يومياً بنفس الوتيرة — لتشغيل ما بناه المشروع!
          </div>
        </div>
      </div>
    </ExecutiveBoardFrame>
  );
};
