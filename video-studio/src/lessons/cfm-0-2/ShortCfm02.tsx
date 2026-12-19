import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { EDITORIAL, SCADA } from '../../design/tokens';

export const ShortCfm02: React.FC = () => {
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
          CFM 0.2 // GRIDFIX ACADEMY
        </span>
        <span style={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: 20, color: SCADA.amber }}>
          ELIGIBILITY
        </span>
      </div>

      <div
        style={{
          opacity: pop,
          transform: `scale(${interpolate(pop, [0, 1], [0.92, 1])})`,
          backgroundColor: SCADA.panel,
          border: `2px solid ${SCADA.amber}`,
          borderRadius: 20,
          padding: 36,
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
        }}
      >
        <h1 style={{ fontSize: 56, fontWeight: 900, color: SCADA.text, margin: 0, lineHeight: 1.25 }}>
          هل شهادة CFM تحتاج دورة إلزامية؟
        </h1>
        <p style={{ fontSize: 32, color: SCADA.emerald, fontWeight: 800, margin: 0 }}>
          لا! الأهلية بالخبرة + التعليم فقط.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          <div style={{ backgroundColor: SCADA.recess, borderRadius: 12, padding: 20, textAlign: 'center' }}>
            <div style={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: 40, fontWeight: 900, color: SCADA.brandBlue }}>
              3 YRS
            </div>
            <div style={{ fontSize: 24, color: SCADA.text, marginTop: 6 }}>بكالوريوس FM</div>
          </div>
          <div style={{ backgroundColor: SCADA.recess, borderRadius: 12, padding: 20, textAlign: 'center' }}>
            <div style={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: 40, fontWeight: 900, color: SCADA.amber }}>
              5 YRS
            </div>
            <div style={{ fontSize: 24, color: SCADA.text, marginTop: 6 }}>أي تخصص آخر</div>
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
        احسب أهليتك الآن مجاناً على GridFix Academy
      </div>
    </AbsoluteFill>
  );
};
