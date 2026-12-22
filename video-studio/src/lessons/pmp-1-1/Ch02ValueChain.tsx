import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { PmpDossierSheet } from '../../design/PmpDossierSheet';
import { PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch02ValueChain: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const s1 = spring({ frame: frame - 15, fps, config: SPRING_CRISP });
  const peopleWalk = interpolate(frame, [70, 200], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const barGrow = interpolate(frame, [160, 265], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <PmpDossierSheet
      title="سلسلة النجاح: المخرج (Output) ← الأثر (Outcome) ← الفائدة (Benefit)"
      sectionTag="VALUE ILLUSTRATION // 1.1"
      sheetLabel="PMP 1.1 // 02"
    >
      <div style={{ flex: 1, display: 'flex', padding: '20px 32px', gap: 22, alignItems: 'stretch' }}>
        {/* Stage 1: 3D-Shaded Facility Building */}
        <div style={{ flex: 1, opacity: s1, border: '2px solid #0284C7', backgroundColor: '#FFFFFF', padding: 16, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ fontSize: 21, fontWeight: 900, color: '#0284C7' }}>1. المخرج (Output)</div>
          <svg viewBox="0 0 280 260" style={{ width: '100%', flex: 1, direction: 'ltr' }}>
            <defs>
              <linearGradient id="glass1" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#BAE6FD" />
                <stop offset="100%" stopColor="#0284C7" />
              </linearGradient>
            </defs>
            <rect x="20" y="218" width="240" height="10" fill="#CBD5E1" />
            {/* Main Building + 3D Side Wing */}
            <rect x="58" y="72" width="144" height="146" fill="#0F172A" stroke="#0284C7" strokeWidth="2.5" />
            <polygon points="202,72 224,84 224,218 202,218" fill="#1E293B" />
            <polygon points="48,72 130,34 212,72" fill="#0284C7" />
            {[74, 118, 162].map((wx) => (
              <g key={wx}>
                <rect x={wx} y="92" width="22" height="28" fill="url(#glass1)" rx="2" />
                <rect x={wx} y="132" width="22" height="28" fill="url(#glass1)" rx="2" />
              </g>
            ))}
            <rect x="112" y="172" width="36" height="46" fill="#38BDF8" stroke="#E0F2FE" strokeWidth="1.5" />
            {/* Tree */}
            <rect x="34" y="192" width="6" height="26" fill="#78350F" />
            <circle cx="37" cy="182" r="14" fill="#10B981" />
            {/* Check Seal */}
            <circle cx="220" cy="54" r="20" fill="#10B981" stroke="#ECFDF5" strokeWidth="3" />
            <text x="220" y="61" textAnchor="middle" fill="#FFF" fontSize="20" fontWeight="bold">✓</text>
          </svg>
          <div style={{ fontSize: 17, fontWeight: 700, color: PMP_THEME.inkMuted }}>المبنى أو النظام جاهز</div>
        </div>

        {/* Stage 2: Lively Entrance Plaza with Walking Stride People */}
        <div style={{ flex: 1, border: `2px solid ${PMP_THEME.emeraldDeep}`, backgroundColor: '#FFFFFF', padding: 16, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ fontSize: 21, fontWeight: 900, color: PMP_THEME.emeraldDeep }}>2. النتيجة (Outcome)</div>
          <svg viewBox="0 0 280 260" style={{ width: '100%', flex: 1, direction: 'ltr' }}>
            <rect x="20" y="218" width="240" height="10" fill="#A7F3D0" />
            <rect x="82" y="60" width="144" height="158" fill="#064E3B" />
            <polygon points="226,60 246,72 246,218 226,218" fill="#022C22" />
            {/* Warm Glowing Lobby Entrance */}
            <rect x="130" y="144" width="48" height="74" fill="#FDE68A" stroke="#F59E0B" strokeWidth="3" />
            <polygon points="130,218 178,218 205,228 103,228" fill="rgba(253,230,138,0.55)" />
            {[98, 142, 186].map((wx) => (
              <rect key={wx} x={wx} y="82" width="22" height="28" fill="#FDE68A" rx="2" />
            ))}

            {/* Walking People with Stride & Shadow */}
            {[0, 1].map((idx) => {
              const px = 22 + idx * 34 + peopleWalk * 108;
              const stride = Math.sin(frame * 0.25 + idx) * 4;
              const op = peopleWalk > 0.85 ? 1 - (peopleWalk - 0.85) * 4 : 1;
              return (
                <g key={idx} transform={`translate(${px}, 162)`} opacity={op}>
                  <ellipse cx="11" cy="56" rx="11" ry="3" fill="rgba(0,0,0,0.3)" />
                  <line x1="8" y1="40" x2={8 + stride} y2="54" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" />
                  <line x1="14" y1="40" x2={14 - stride} y2="54" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" />
                  <rect x="3" y="18" width="16" height="24" rx="4" fill={idx === 0 ? '#0284C7' : '#F59E0B'} />
                  <circle cx="11" cy="9" r="8" fill="#FDE68A" />
                </g>
              );
            })}
          </svg>
          <div style={{ fontSize: 17, fontWeight: 700, color: PMP_THEME.inkMuted }}>الناس يستخدمونه فعلياً</div>
        </div>

        {/* Stage 3: 3D Extruded Growth Bars & Gleaming Gold Coin */}
        <div style={{ flex: 1, border: `2px solid ${PMP_THEME.gold}`, backgroundColor: '#FFFFFF', padding: 16, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ fontSize: 21, fontWeight: 900, color: PMP_THEME.gold }}>3. الفائدة (Benefit)</div>
          <svg viewBox="0 0 280 260" style={{ width: '100%', flex: 1, direction: 'ltr' }}>
            <line x1="34" y1="218" x2="246" y2="218" stroke="#0F172A" strokeWidth="3" />
            {[
              { x: 54, h: 62 * barGrow, front: '#064E3B', side: '#022C22', top: '#10B981' },
              { x: 114, h: 105 * barGrow, front: '#047857', side: '#064E3B', top: '#34D399' },
              { x: 174, h: 150 * barGrow, front: '#D97706', side: '#92400E', top: '#FCD34D' },
            ].map((b, i) => {
              const y = 218 - b.h;
              return (
                <g key={i}>
                  <rect x={b.x} y={y} width="36" height={b.h} fill={b.front} />
                  {b.h > 4 && (
                    <>
                      <polygon points={`${b.x + 36},${y} ${b.x + 46},${y - 8} ${b.x + 46},${210} ${b.x + 36},218`} fill={b.side} />
                      <polygon points={`${b.x},${y} ${b.x + 10},${y - 8} ${b.x + 46},${y - 8} ${b.x + 36},${y}`} fill={b.top} />
                    </>
                  )}
                </g>
              );
            })}

            {barGrow > 0.55 && (
              <g transform={`translate(196, ${54 - barGrow * 14})`}>
                <circle cx="0" cy="0" r="22" fill="#D97706" />
                <circle cx="0" cy="0" r="18" fill="#FBBF24" stroke="#FEF3C7" strokeWidth="2" />
                <text x="0" y="6" textAnchor="middle" fill="#78350F" fontSize="16" fontWeight="bold">$$+</text>
              </g>
            )}
          </svg>
          <div style={{ fontSize: 17, fontWeight: 700, color: PMP_THEME.inkMuted }}>عائد مستدام على المدى الطويل</div>
        </div>
      </div>
    </PmpDossierSheet>
  );
};
