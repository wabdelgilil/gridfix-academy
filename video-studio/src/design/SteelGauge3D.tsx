import React from 'react';
import { interpolate } from 'remotion';
import { SCADA } from './tokens';

interface SteelGauge3DProps {
  value: number; // 0..100
  size?: number;
  idSuffix?: string;
}

export const SteelGauge3D: React.FC<SteelGauge3DProps> = ({
  value,
  size = 185,
  idSuffix = 'main',
}) => {
  const clamped = Math.max(0, Math.min(100, value));
  const needleAngle = interpolate(clamped, [0, 100], [-110, 110]);

  return (
    <svg width={size} height={size * 0.85} viewBox="0 0 210 176" style={{ direction: 'ltr' }}>
      <defs>
        <linearGradient id={`steelBezel-${idSuffix}`} x1="12%" y1="8%" x2="88%" y2="92%">
          <stop offset="0%" stopColor="#e2e8f0" />
          <stop offset="28%" stopColor="#64748b" />
          <stop offset="68%" stopColor="#1e293b" />
          <stop offset="100%" stopColor="#94a3b8" />
        </linearGradient>
        <radialGradient id={`dialFace-${idSuffix}`} cx="45%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#1e232d" />
          <stop offset="100%" stopColor="#090b0f" />
        </radialGradient>
        <radialGradient id={`brassCap-${idSuffix}`} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="45%" stopColor="#eab308" />
          <stop offset="100%" stopColor="#854d0e" />
        </radialGradient>
        <linearGradient id={`glassGloss-${idSuffix}`} x1="0%" y1="0%" x2="60%" y2="80%">
          <stop offset="0%" stopColor="rgba(255,255,255,0.22)" />
          <stop offset="45%" stopColor="rgba(255,255,255,0.03)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0)" />
        </linearGradient>
      </defs>

      <circle cx="105" cy="96" r="74" fill={`url(#steelBezel-${idSuffix})`} stroke="#0f172a" strokeWidth="1.5" />
      <circle cx="105" cy="96" r="64" fill={`url(#dialFace-${idSuffix})`} stroke="#020617" strokeWidth="2.5" />

      <path d="M 55 124 A 56 56 0 0 1 68 54" fill="none" stroke="#991b1b" strokeWidth="7" />
      <path d="M 68 54 A 56 56 0 0 1 132 47" fill="none" stroke="#b45309" strokeWidth="7" />
      <path d="M 132 47 A 56 56 0 0 1 155 124" fill="none" stroke={SCADA.emerald} strokeWidth="7" />

      {Array.from({ length: 19 }, (_, idx) => {
        const deg = -110 + idx * (220 / 18);
        const rad = ((deg - 90) * Math.PI) / 180;
        const isMajor = idx % 3 === 0;
        const r1 = isMajor ? 45 : 49;
        const r2 = 57;
        return (
          <line
            key={idx}
            x1={105 + Math.cos(rad) * r1}
            y1={96 + Math.sin(rad) * r1}
            x2={105 + Math.cos(rad) * r2}
            y2={96 + Math.sin(rad) * r2}
            stroke={isMajor ? '#e2e8f0' : '#64748b'}
            strokeWidth={isMajor ? 2 : 1.1}
          />
        );
      })}

      <g transform={`translate(2, 4) rotate(${needleAngle} 105 96)`}>
        <polygon points="103,96 107,96 105,42" fill="rgba(0,0,0,0.6)" />
      </g>
      <g transform={`rotate(${needleAngle} 105 96)`}>
        <polygon points="102.5,104 107.5,104 105,40" fill="#f8fafc" />
        <polygon points="104,40 106,40 105,54" fill={SCADA.red} />
      </g>

      <circle cx="105" cy="96" r="10" fill={`url(#brassCap-${idSuffix})`} stroke="#422006" strokeWidth="1.5" />
      <circle cx="102" cy="93" r="2.5" fill="rgba(255,255,255,0.75)" />
      <path d="M 48 86 A 60 60 0 0 1 154 62 Q 105 82 48 86 Z" fill={`url(#glassGloss-${idSuffix})`} />
    </svg>
  );
};
