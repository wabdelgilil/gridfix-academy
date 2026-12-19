import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { EDITORIAL, SCADA } from '../../design/tokens';

export const ShortCfm01: React.FC = () => {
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
          CFM 0.1 // GRIDFIX ACADEMY
        </span>
        <span style={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: 20, color: SCADA.amber }}>
          ISO 41001 & IFMA
        </span>
      </div>

      <div
        style={{
          opacity: pop,
          transform: `scale(${interpolate(pop, [0, 1], [0.92, 1])})`,
          backgroundColor: SCADA.panel,
          border: `2px solid ${SCADA.brandBlue}`,
          borderRadius: 20,
          padding: 36,
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
        }}
      >
        <h1 style={{ fontSize: 58, fontWeight: 900, color: SCADA.text, margin: 0, lineHeight: 1.25 }}>
          إدارة المنشآت مش تنظيف وصيانة وبس!
        </h1>
        <p style={{ fontSize: 32, color: SCADA.muted, margin: 0, lineHeight: 1.5 }}>
          4 ركائز بتحكم كل منشأة: المكان، الناس، الأعمال، والتقنية.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          {['المكان (Place)', 'الناس (People)', 'الأعمال (Process)', 'التقنية (Tech)'].map((item) => (
            <div
              key={item}
              style={{
                backgroundColor: SCADA.recess,
                border: `1.5px solid ${SCADA.border}`,
                borderRadius: 12,
                padding: '18px 20px',
                fontSize: 28,
                fontWeight: 800,
                color: SCADA.emerald,
                textAlign: 'center',
              }}
            >
              {item}
            </div>
          ))}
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
        الحلقة الكاملة + الأداة التفاعلية على GridFix
      </div>
    </AbsoluteFill>
  );
};
