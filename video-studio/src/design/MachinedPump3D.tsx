import React from 'react';
import { IBM_MONO, SCADA } from './tokens';

interface MachinedPump3DProps {
  impellerDeg: number;
  flowOffset: number;
  mode?: 'healthy' | 'fault';
  width?: number;
  height?: number;
  sensorLabel?: string;
}

export const MachinedPump3D: React.FC<MachinedPump3DProps> = ({
  impellerDeg,
  flowOffset,
  mode = 'healthy',
  width = 390,
  height = 350,
  sensorLabel = 'SENSOR #1',
}) => {
  const isFault = mode === 'fault';
  const ringTop = isFault ? '#f87171' : '#38bdf8';
  const ringMid = isFault ? '#dc2626' : '#1482DB';
  const ringDark = isFault ? '#7f1d1d' : '#08467d';
  const accentStroke = isFault ? SCADA.red : SCADA.amber;

  return (
    <svg width={width} height={height} viewBox="0 0 390 350" style={{ direction: 'ltr' }}>
      <defs>
        <linearGradient id={`casing-${mode}`} x1="15%" y1="10%" x2="85%" y2="90%">
          <stop offset="0%" stopColor="#4b5563" />
          <stop offset="35%" stopColor="#262c36" />
          <stop offset="75%" stopColor="#151921" />
          <stop offset="100%" stopColor="#334155" />
        </linearGradient>
        <linearGradient id={`enamel-${mode}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={ringTop} />
          <stop offset="32%" stopColor={ringMid} />
          <stop offset="82%" stopColor={ringDark} />
          <stop offset="100%" stopColor="#041527" />
        </linearGradient>
        <radialGradient id={`chamber-${mode}`} cx="42%" cy="38%" r="60%">
          <stop offset="0%" stopColor="#1e2430" />
          <stop offset="65%" stopColor="#0d1017" />
          <stop offset="100%" stopColor="#05070a" />
        </radialGradient>
        <linearGradient id={`blade-${mode}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f8fafc" />
          <stop offset="45%" stopColor="#94a3b8" />
          <stop offset="100%" stopColor="#475569" />
        </linearGradient>
        <radialGradient id={`brass-${mode}`} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="45%" stopColor="#eab308" />
          <stop offset="100%" stopColor="#854d0e" />
        </radialGradient>
        <linearGradient id={`pipe-${mode}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#1e293b" />
          <stop offset="32%" stopColor="#64748b" />
          <stop offset="52%" stopColor="#94a3b8" />
          <stop offset="82%" stopColor="#1e293b" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
        <filter id={`cast-${mode}`} x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="10" stdDeviation="8" floodColor="#000000" floodOpacity="0.6" />
        </filter>
      </defs>

      <ellipse cx="185" cy="322" rx="125" ry="14" fill="rgba(0,0,0,0.5)" />

      {/* Mounting Feet & Baseplate */}
      <path d="M 92 278 L 122 278 L 114 316 L 78 316 Z" fill={`url(#casing-${mode})`} stroke="#0f172a" strokeWidth="1.5" />
      <path d="M 278 278 L 248 278 L 256 316 L 292 316 Z" fill={`url(#casing-${mode})`} stroke="#0f172a" strokeWidth="1.5" />
      <rect x="64" y="312" width="242" height="12" rx="2" fill={`url(#casing-${mode})`} stroke="#475569" strokeWidth="1" />

      {/* Cylindrical Discharge Pipe & Flange */}
      <rect x="158" y="22" width="54" height="62" fill={`url(#pipe-${mode})`} stroke="#0f172a" strokeWidth="1.5" />
      <rect x="142" y="16" width="86" height="13" rx="2" fill={`url(#pipe-${mode})`} stroke="#64748b" strokeWidth="1" />
      {[0, 1].map((i) => {
        const y = 66 - ((flowOffset + i * 22) % 36);
        return (
          <path
            key={i}
            d={`M 178 ${y} L 185 ${y - 7} L 192 ${y}`}
            fill="none"
            stroke={ringTop}
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.85"
          />
        );
      })}

      {/* Cast-Iron Volute Casing + 8 Hex Flange Bolts */}
      <g filter={`url(#cast-${mode})`}>
        <circle cx="185" cy="182" r="126" fill={`url(#casing-${mode})`} stroke="#64748b" strokeWidth="1.5" />
        <circle cx="185" cy="182" r="110" fill={`url(#enamel-${mode})`} stroke="#0f172a" strokeWidth="2" />
        <circle cx="185" cy="182" r="96" fill={`url(#casing-${mode})`} stroke="#0f172a" strokeWidth="2" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
          const rad = (deg * Math.PI) / 180;
          const bx = 185 + Math.cos(rad) * 118;
          const by = 182 + Math.sin(rad) * 118;
          return (
            <g key={deg}>
              <circle cx={bx} cy={by} r="6.5" fill="#0f172a" />
              <circle cx={bx - 0.8} cy={by - 0.8} r="4.5" fill={`url(#blade-${mode})`} />
            </g>
          );
        })}
      </g>

      {/* Recessed Impeller Cavity */}
      <circle cx="185" cy="182" r="88" fill={`url(#chamber-${mode})`} stroke="#020617" strokeWidth="3" />
      <path d="M 110 135 A 88 88 0 0 1 240 112" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="2" />

      {/* Rotating Metallic Impeller */}
      <g transform={`rotate(${impellerDeg} 185 182)`}>
        {[0, 60, 120, 180, 240, 300].map((a) => (
          <g key={a} transform={`rotate(${a} 185 182)`}>
            <path
              d="M 188 186 Q 214 146 258 140"
              fill="none"
              stroke="rgba(0,0,0,0.65)"
              strokeWidth="10"
              strokeLinecap="round"
            />
            <path
              d="M 185 182 Q 212 142 256 136"
              fill="none"
              stroke={`url(#blade-${mode})`}
              strokeWidth="7.5"
              strokeLinecap="round"
            />
          </g>
        ))}
        <circle cx="185" cy="182" r="26" fill={`url(#casing-${mode})`} stroke="#94a3b8" strokeWidth="2" />
        <circle cx="185" cy="182" r="14" fill={`url(#brass-${mode})`} stroke="#713f12" strokeWidth="1.5" />
        <circle cx="181" cy="178" r="3.5" fill="rgba(255,255,255,0.75)" />
      </g>

      {/* Mounted Accelerometer Probe */}
      <g transform="translate(278, 102) rotate(-32)">
        <rect x="0" y="0" width="28" height="16" rx="2" fill={`url(#brass-${mode})`} stroke="#422006" strokeWidth="1.2" />
        <rect x="28" y="3" width="12" height="10" fill={`url(#blade-${mode})`} />
      </g>
      <line x1="306" y1="88" x2="342" y2="62" stroke={accentStroke} strokeWidth="1.8" />
      <text x="382" y="54" textAnchor="end" fill={accentStroke} fontSize="14" fontFamily={IBM_MONO} fontWeight="700">
        {sensorLabel}
      </text>
    </svg>
  );
};
