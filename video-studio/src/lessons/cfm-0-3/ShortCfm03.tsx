import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { EDITORIAL, SCADA } from '../../design/tokens';

export const ShortCfm03: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: frame - 8, fps, config: { damping: 14 } });

  return (
    <AbsoluteFill
      dir="rtl"
      style={{
        backgroundColor: SCADA.bg,
        padding: 48,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        fontFamily: 'Cairo, sans-serif',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: 22, color: SCADA.brandBlue, fontWeight: 700 }}>
          CFM 0.3 // GRIDFIX ACADEMY
        </span>
        <span style={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: 20, color: SCADA.emerald }}>
          REV 01-2026
        </span>
      </div>

      <div
        style={{
          opacity: pop,
          transform: `scale(${interpolate(pop, [0, 1], [0.92, 1])})`,
          backgroundColor: SCADA.panel,
          border: `2px solid ${SCADA.emerald}`,
          borderRadius: 20,
          padding: 36,
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
        }}
      >
        <h1 style={{ fontSize: 56, fontWeight: 900, color: SCADA.text, margin: 0, lineHeight: 1.25 }}>
          أكبر تغيير في امتحان CFM 2026!
        </h1>
        <p style={{ fontSize: 32, color: SCADA.amber, fontWeight: 800, margin: 0 }}>
          المجالات العشرة بقت متساوية الوزن: 10 أسئلة لكل مجال!
        </p>
        <div style={{ backgroundColor: SCADA.recess, borderRadius: 12, padding: 24, textAlign: 'center' }}>
          <div style={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: 44, fontWeight: 900, color: SCADA.emerald }}>
            10 DOMAINS × 10 Qs = 100
          </div>
          <div style={{ fontSize: 24, color: SCADA.text, marginTop: 8 }}>
            التوازن الشامل أهم من التركيز على مجال واحد
          </div>
        </div>
      </div>

      <div
        style={{
          backgroundColor: EDITORIAL.brandBlue,
          borderRadius: 14,
          padding: '20px 28px',
          fontSize: 30,
          fontWeight: 800,
          color: '#ffffff',
          textAlign: 'center',
        }}
      >
        استكشف المجالات العشرة على GridFix Academy
      </div>
    </AbsoluteFill>
  );
};
