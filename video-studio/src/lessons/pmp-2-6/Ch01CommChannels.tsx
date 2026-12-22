import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { PmpDossierSheet } from '../../design/PmpDossierSheet';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch01CommChannels: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const leftEnter = spring({ frame: frame - 8, fps, config: SPRING_CRISP });
  const reveal8 = interpolate(frame, [95, 190], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const pts4 = [
    { x: 195, y: 115 },
    { x: 385, y: 115 },
    { x: 385, y: 275 },
    { x: 195, y: 275 },
  ];

  const pts8 = Array.from({ length: 8 }).map((_, i) => {
    const a = (i / 8) * Math.PI * 2;
    return { x: 890 + Math.cos(a) * 120, y: 195 + Math.sin(a) * 120 };
  });

  return (
    <PmpDossierSheet
      title="معادلة قنوات التواصل N(N-1)÷2 ونقل المعرفة"
      sectionTag="COMMUNICATION CHANNELS"
      sheetLabel="PMP 2.6 // 01 / 05"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          {/* LEFT: SMALL TEAM TABLE (N=4 -> 6 CALM CHANNELS) */}
          <g opacity={leftEnter}>
            <circle cx={290} cy={195} r={54} fill="#ECFDF5" stroke={PMP_THEME.emeraldDeep} strokeWidth={2.5} />
            {pts4.map((a, i) =>
              pts4.slice(i + 1).map((b, j) => (
                <line key={`4-${i}-${j}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={PMP_THEME.emeraldDeep} strokeWidth={3} />
              ))
            )}
            {pts4.map((p, i) => (
              <g key={`n4-${i}`} transform={`translate(${p.x}, ${p.y})`}>
                <circle cx={0} cy={-4} r={18} fill="#FDE68A" stroke={PMP_THEME.emeraldDeep} strokeWidth={2.5} />
                <circle cx={-5} cy={-6} r={2} fill="#0F172A" />
                <circle cx={5} cy={-6} r={2} fill="#0F172A" />
                <path d="M -5 3 Q 0 8, 5 3" fill="none" stroke="#064E3B" strokeWidth={2} />
              </g>
            ))}
            <text x={290} y={348} textAnchor="middle" fill={PMP_THEME.emeraldDeep} fontSize={22} fontWeight={900} fontFamily={IBM_MONO}>
              N = 4 → 6 قنوات (منضبط)
            </text>
          </g>

          {/* CENTER FORMULA BADGE */}
          <g transform="translate(590, 195)">
            <rect x={-72} y={-40} width={144} height={80} rx={10} fill="#0F172A" stroke={PMP_THEME.gold} strokeWidth={3} />
            <text x={0} y={-6} textAnchor="middle" fill={PMP_THEME.gold} fontSize={18} fontWeight={900} fontFamily={IBM_MONO}>
              N(N - 1) / 2
            </text>
            <text x={0} y={20} textAnchor="middle" fill="#CBD5E1" fontSize={13} fontFamily={IBM_ARABIC}>
              انفجار القنوات!
            </text>
          </g>

          {/* RIGHT: DOUBLED TEAM (N=8 -> 28 TANGLED CHANNELS) */}
          <g opacity={reveal8}>
            {pts8.map((a, i) =>
              pts8.slice(i + 1).map((b, j) => (
                <line key={`8-${i}-${j}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#DC2626" strokeWidth={2.2} opacity={0.62} />
              ))
            )}
            {pts8.map((p, i) => (
              <g key={`n8-${i}`} transform={`translate(${p.x}, ${p.y})`}>
                <circle cx={0} cy={-2} r={16} fill="#FDE68A" stroke="#DC2626" strokeWidth={2.5} />
                <circle cx={-4} cy={-4} r={2} fill="#0F172A" />
                <circle cx={4} cy={-4} r={2} fill="#0F172A" />
                <path d="M -4 5 Q 0 1, 4 5" fill="none" stroke="#991B1B" strokeWidth={1.8} />
              </g>
            ))}
            <text x={890} y={348} textAnchor="middle" fill="#DC2626" fontSize={22} fontWeight={900} fontFamily={IBM_MONO}>
              N = 8 → 28 قناة! (تشابك 4.6x)
            </text>
          </g>

          <text x={600} y={426} textAnchor="middle" fill={PMP_THEME.ink} fontSize={19} fontWeight={800} fontFamily={IBM_ARABIC}>
            مضاعفة الفريق تزيد قنوات التواصل 4.6 أضعاف — لذا نحتاج خطة تواصل ونقل معرفة منضبطة!
          </text>
        </svg>
      </div>
    </PmpDossierSheet>
  );
};
