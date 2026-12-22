import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch04WarRoomCase: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const dialProgress = interpolate(frame, [20, 120], [0, 1], { extrapolateRight: 'clamp' });
  const barProgress = interpolate(frame, [130, 220], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const actionReveal = spring({ frame: frame - 210, fps, config: SPRING_CRISP });

  const gauges = [
    { x: 240, label: 'SPI (الجدول)', val: (1 - dialProgress * 0.2).toFixed(2), pct: 1 - dialProgress * 0.2, color: PMP_THEME.crimson },
    { x: 520, label: 'CPI (التكلفة)', val: (1 - dialProgress * 0.2).toFixed(2), pct: 1 - dialProgress * 0.2, color: PMP_THEME.crimson },
    { x: 800, label: 'TCPI (المطلوب)', val: (1 + dialProgress * 0.2).toFixed(2), pct: Math.min(1, 0.7 + dialProgress * 0.3), color: PMP_THEME.goldBright },
  ];

  return (
    <ExecutiveBoardFrame
      title="غرفة عمليات PMO — تشخيص التنبؤ المالي (EAC vs BAC)"
      statusLabel="WAR ROOM FORECAST"
      statusColor={PMP_THEME.crimson}
      sheetLabel="PMP 4.3 // 04 / 05"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          {/* 3 Live Radial SVG Gauges across Top */}
          {gauges.map((g) => {
            const dashOffset = 251 * (1 - g.pct * 0.85);
            return (
              <g key={g.label} transform={`translate(${g.x}, 125)`}>
                <circle cx={0} cy={0} r={54} fill="#0F172A" stroke="#1E293B" strokeWidth={12} />
                <circle
                  cx={0}
                  cy={0}
                  r={54}
                  fill="none"
                  stroke={g.color}
                  strokeWidth={12}
                  strokeDasharray="251"
                  strokeDashoffset={dashOffset}
                  strokeLinecap="round"
                  transform="rotate(-90)"
                />
                <text x={0} y={8} textAnchor="middle" fill={g.color} fontSize={24} fontWeight={900} fontFamily={IBM_MONO}>
                  {g.val}
                </text>
                <text x={0} y={82} textAnchor="middle" fill="#FFFFFF" fontSize={16} fontWeight={800} fontFamily={IBM_ARABIC}>
                  {g.label}
                </text>
              </g>
            );
          })}

          {/* Forecast Bar Comparison: BAC ($1.00M) vs EAC ($1.25M) */}
          <g transform="translate(130, 265)">
            <text x={0} y={-8} fill={PMP_THEME.emerald} fontSize={16} fontWeight={800} fontFamily={IBM_MONO}>
              BAC = $1.00M (الميزانية المعتمدة)
            </text>
            <rect x={0} y={4} width={520} height={28} rx={6} fill={PMP_THEME.emerald} />

            <text x={0} y={66} fill={PMP_THEME.crimson} fontSize={16} fontWeight={800} fontFamily={IBM_MONO}>
              EAC = BAC / CPI = $1.25M (+$250k عجز متوقع!)
            </text>
            <rect x={0} y={78} width={650 * barProgress} height={28} rx={6} fill={PMP_THEME.crimson} />
          </g>

          {/* PM & Sponsor in PMO War Room Reacting to EAC Alert */}
          <CartoonCharacter x={950} y={308} scale={0.95} role="pm" mood="worried" facing="right" holding="tablet" />
          <CartoonCharacter x={1090} y={308} scale={0.95} role="sponsor" mood="focused" facing="left" holding="key" />
          {actionReveal > 0.2 && (
            <CartoonSpeechBubble x={1020} y={135} w={235} text="نطلب تمويلاً أو نُراجع النطاق!" color="#DC2626" bg="#FEF2F2" />
          )}

          <text x={600} y={435} textAnchor="middle" fill={PMP_THEME.warRoomText} fontSize={18} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            إذا هبط CPI إلى 0.80 فإن التنبؤ الحقيقي للتكلفة النهائية هو $1.25M وليس $1.00M!
          </text>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
