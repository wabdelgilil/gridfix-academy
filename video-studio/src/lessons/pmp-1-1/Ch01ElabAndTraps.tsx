import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch01ElabAndTraps: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const zoom = interpolate(frame, [15, 135], [0.42, 1], { extrapolateRight: 'clamp' });
  const leakDrop = (frame * 2.4) % 44;
  const fogDrift = Math.sin(frame * 0.05) * 9;
  const boltFlash = 0.65 + 0.35 * Math.sin(frame * 0.25);

  const t1 = spring({ frame: frame - 65, fps, config: SPRING_CRISP });
  const t2 = spring({ frame: frame - 105, fps, config: SPRING_CRISP });
  const t3 = spring({ frame: frame - 145, fps, config: SPRING_CRISP });
  const t4 = spring({ frame: frame - 185, fps, config: SPRING_CRISP });

  return (
    <ExecutiveBoardFrame
      title="لماذا تنجح المشاريع أو تفشل؟ (التفصيل التدريجي وأفخاخ الفشل)"
      statusLabel="LESSON 1.1 // STORY"
      statusColor={PMP_THEME.emerald}
      sheetLabel="PMP 1.1 // 01"
    >
      <div style={{ flex: 1, display: 'flex', padding: '20px 34px', gap: 26, alignItems: 'stretch' }}>
        {/* Left: High-Craft Metallic Magnifying Lens over Architectural Floorplan */}
        <div
          style={{
            flex: 0.95,
            border: `2px solid ${PMP_THEME.emerald}`,
            backgroundColor: PMP_THEME.warRoomPanel,
            padding: 18,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ fontSize: 21, fontWeight: 800, color: PMP_THEME.emerald }}>
            التفصيل التدريجي (Progressive Elaboration)
          </div>

          <svg viewBox="0 0 420 340" style={{ width: '100%', height: 320, direction: 'ltr' }}>
            <defs>
              <radialGradient id="lensGlass" cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="rgba(125,211,252,0.22)" />
                <stop offset="100%" stopColor="rgba(15,23,42,0.95)" />
              </radialGradient>
              <linearGradient id="bezelGold" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FDE68A" />
                <stop offset="50%" stopColor="#D97706" />
                <stop offset="100%" stopColor="#78350F" />
              </linearGradient>
              <clipPath id="lensClip">
                <circle cx="195" cy="158" r="118" />
              </clipPath>
            </defs>

            {/* Handle with 3D Shading */}
            <line x1="280" y1="242" x2="352" y2="314" stroke="#475569" strokeWidth="22" strokeLinecap="round" />
            <line x1="280" y1="242" x2="352" y2="314" stroke="url(#bezelGold)" strokeWidth="14" strokeLinecap="round" />

            {/* Lens Background */}
            <circle cx="195" cy="158" r="122" fill="#0B1320" />

            {/* Zoomed Architectural Blueprint clipped cleanly inside Lens */}
            <g clipPath="url(#lensClip)">
              <g transform={`translate(195, 158) scale(${zoom}) translate(-195, -158)`}>
                {/* Blueprint Grid */}
                {[98, 128, 158, 188, 218].map((gy) => (
                  <line key={gy} x1="70" y1={gy} x2="320" y2={gy} stroke="rgba(56,189,248,0.16)" strokeWidth="1" />
                ))}
                {[105, 145, 185, 225, 265].map((gx) => (
                  <line key={gx} x1={gx} y1="60" x2={gx} y2="260" stroke="rgba(56,189,248,0.16)" strokeWidth="1" />
                ))}
                {/* Outer Structural Walls */}
                <rect x="95" y="82" width="200" height="152" fill="rgba(16,185,129,0.12)" stroke="#10B981" strokeWidth="4" />
                {/* Interior Partition Walls + Door Swing Arcs */}
                <line x1="95" y1="152" x2="295" y2="152" stroke="#38BDF8" strokeWidth="3" />
                <line x1="195" y1="82" x2="195" y2="234" stroke="#38BDF8" strokeWidth="3" />
                <path d="M 195 112 A 24 24 0 0 1 219 136" fill="none" stroke="#F59E0B" strokeWidth="2" strokeDasharray="3 3" />
                {/* Structural Columns */}
                {[
                  [95, 82],
                  [195, 82],
                  [295, 82],
                  [95, 234],
                  [195, 234],
                  [295, 234],
                ].map(([cx, cy], i) => (
                  <rect key={i} x={cx - 5} y={cy - 5} width="10" height="10" fill="#F59E0B" />
                ))}
                {/* Room Zone Highlights */}
                <rect x="112" y="96" width="66" height="42" fill="rgba(56,189,248,0.22)" stroke="#38BDF8" strokeWidth="1.5" />
                <rect x="212" y="168" width="66" height="52" fill="rgba(16,185,129,0.25)" stroke="#10B981" strokeWidth="1.5" />
              </g>
              {/* Glass Specular Glare */}
              <circle cx="195" cy="158" r="118" fill="url(#lensGlass)" pointerEvents="none" />
              <path d="M 115 95 A 95 95 0 0 1 235 68" fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="6" strokeLinecap="round" />
            </g>

            {/* Metallic Bezel Ring */}
            <circle cx="195" cy="158" r="122" fill="none" stroke="url(#bezelGold)" strokeWidth="10" />
          </svg>

          <div style={{ fontSize: 16, color: PMP_THEME.warRoomMuted, textAlign: 'center' }}>
            تتضح التفاصيل تدريجياً مع التقدم دون تغيير الهدف!
          </div>
        </div>

        {/* Right: 4 Rich Illustrated Failure Scenarios */}
        <div style={{ flex: 1.15, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
          {/* Trap 1: 3D Dartboard + Missed Arrow in Fog */}
          <div style={{ opacity: t1, border: `1.5px solid ${PMP_THEME.crimson}`, backgroundColor: PMP_THEME.crimsonSoft, padding: 14, textAlign: 'center' }}>
            <svg viewBox="0 0 200 120" style={{ width: '100%', height: 118, direction: 'ltr' }}>
              <circle cx="100" cy="60" r="42" fill="#1E293B" stroke="#EF4444" strokeWidth="4" />
              <circle cx="100" cy="60" r="28" fill="#0F172A" stroke="#FCA5A5" strokeWidth="4" />
              <circle cx="100" cy="60" r="12" fill="#EF4444" />
              {/* Missed Arrow stuck at edge */}
              <line x1="36" y1="26" x2="64" y2="48" stroke="#F59E0B" strokeWidth="3.5" />
              <polygon points="64,48 56,46 60,40" fill="#FDE68A" />
              {/* Layered Fog */}
              <ellipse cx={82 + fogDrift} cy="52" rx="44" ry="16" fill="#CBD5E1" opacity="0.55" />
              <ellipse cx={118 - fogDrift} cy="68" rx="40" ry="14" fill="#94A3B8" opacity="0.5" />
            </svg>
            <div style={{ fontSize: 18, fontWeight: 800, color: '#FFF' }}>1. أهداف غامضة</div>
          </div>

          {/* Trap 2: Iron Gate + Padlock + Excluded Stakeholder */}
          <div style={{ opacity: t2, border: `1.5px solid ${PMP_THEME.crimson}`, backgroundColor: PMP_THEME.crimsonSoft, padding: 14, textAlign: 'center' }}>
            <svg viewBox="0 0 200 120" style={{ width: '100%', height: 118, direction: 'ltr' }}>
              {/* Fence Bars */}
              {[95, 112, 129].map((fx) => (
                <line key={fx} x1={fx} y1="18" x2={fx} y2="104" stroke="#64748B" strokeWidth="4" />
              ))}
              <line x1="88" y1="36" x2="136" y2="36" stroke="#94A3B8" strokeWidth="4" />
              <line x1="88" y1="86" x2="136" y2="86" stroke="#94A3B8" strokeWidth="4" />
              {/* Person Outside */}
              <ellipse cx="52" cy="104" rx="14" ry="4" fill="rgba(0,0,0,0.4)" />
              <rect x="44" y="80" width="6" height="22" fill="#334155" />
              <rect x="54" y="80" width="6" height="22" fill="#334155" />
              <rect x="40" y="54" width="24" height="28" rx="4" fill="#38BDF8" />
              <circle cx="52" cy="42" r="10" fill="#FDE68A" />
              {/* Warning Bubble */}
              <circle cx="162" cy="42" r="16" fill="#EF4444" stroke="#FCA5A5" strokeWidth="2" />
              <text x="162" y="49" textAnchor="middle" fill="#FFF" fontSize="20" fontWeight="bold">!</text>
            </svg>
            <div style={{ fontSize: 18, fontWeight: 800, color: '#FFF' }}>2. تجاهل المعنيين</div>
          </div>

          {/* Trap 3: 3D Flanged Copper Pipe with Budget Leak */}
          <div style={{ opacity: t3, border: `1.5px solid ${PMP_THEME.crimson}`, backgroundColor: PMP_THEME.crimsonSoft, padding: 14, textAlign: 'center' }}>
            <svg viewBox="0 0 200 120" style={{ width: '100%', height: 118, direction: 'ltr' }}>
              <defs>
                <linearGradient id="pipeGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#94A3B8" />
                  <stop offset="45%" stopColor="#475569" />
                  <stop offset="100%" stopColor="#1E293B" />
                </linearGradient>
              </defs>
              <rect x="20" y="28" width="160" height="24" fill="url(#pipeGrad)" />
              <rect x="34" y="22" width="10" height="36" fill="#64748B" />
              <rect x="156" y="22" width="10" height="36" fill="#64748B" />
              {/* Jagged Crack */}
              <polyline points="92,52 98,42 104,52" fill="none" stroke="#EF4444" strokeWidth="3" />
              {/* Leaking Drops */}
              <path d={`M 98 ${54 + leakDrop} Q 104 ${62 + leakDrop} 98 ${66 + leakDrop} Q 92 ${62 + leakDrop} 98 ${54 + leakDrop}`} fill="#F59E0B" />
              <ellipse cx="98" cy="106" rx="26" ry="5" fill="rgba(245,158,11,0.45)" />
            </svg>
            <div style={{ fontSize: 18, fontWeight: 800, color: '#FFF' }}>3. زحف وتسرب النطاق</div>
          </div>

          {/* Trap 4: Layered Storm Cloud + Glowing Lightning over 3D Building */}
          <div style={{ opacity: t4, border: `1.5px solid ${PMP_THEME.crimson}`, backgroundColor: PMP_THEME.crimsonSoft, padding: 14, textAlign: 'center' }}>
            <svg viewBox="0 0 200 120" style={{ width: '100%', height: 118, direction: 'ltr' }}>
              <ellipse cx="75" cy="30" rx="34" ry="15" fill="#475569" />
              <ellipse cx="105" cy="26" rx="30" ry="16" fill="#64748B" />
              <polygon points="94,40 78,66 90,66 80,92 108,58 96,58" fill="#F59E0B" opacity={boltFlash} />
              {/* 3D Building */}
              <rect x="118" y="56" width="44" height="46" fill="#1E293B" stroke="#94A3B8" strokeWidth="2" />
              <polygon points="162,56 172,62 172,108 162,102" fill="#0F172A" />
              <rect x="126" y="64" width="10" height="10" fill="#38BDF8" />
              <rect x="144" y="64" width="10" height="10" fill="#38BDF8" />
            </svg>
            <div style={{ fontSize: 18, fontWeight: 800, color: '#FFF' }}>4. مخاطر بلا حماية</div>
          </div>
        </div>
      </div>
    </ExecutiveBoardFrame>
  );
};
