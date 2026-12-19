import React from 'react';
import { AbsoluteFill } from 'remotion';
import { EDITORIAL, IBM_ARABIC, IBM_MONO, SCADA } from '../../design/tokens';

export const ThumbnailCmrp45: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: EDITORIAL.paper,
        fontFamily: IBM_ARABIC,
        direction: 'rtl',
        display: 'grid',
        gridTemplateColumns: '0.9fr 1.1fr',
      }}
    >
      <div
        style={{
          backgroundColor: SCADA.bg,
          padding: 40,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          direction: 'ltr',
        }}
      >
        <div style={{ fontFamily: IBM_MONO, fontSize: 18, fontWeight: 800, color: '#38BDF8' }}>
          PILLAR 5 // WORLD-CLASS KPIs
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ backgroundColor: '#171A21', borderRadius: 10, padding: 14, fontFamily: IBM_MONO, fontSize: 20, color: '#38BDF8', fontWeight: 800 }}>
            WRENCH TIME: 55% – 65%
          </div>
          <div style={{ backgroundColor: '#171A21', borderRadius: 10, padding: 14, fontFamily: IBM_MONO, fontSize: 20, color: SCADA.emerald, fontWeight: 800 }}>
            PM (±10%): 95% – 99%
          </div>
          <div style={{ backgroundColor: '#171A21', borderRadius: 10, padding: 14, fontFamily: IBM_MONO, fontSize: 20, color: SCADA.amber, fontWeight: 800 }}>
            SCHEDULE: 80% – 85%+
          </div>
        </div>

        <div style={{ fontFamily: IBM_MONO, fontSize: 20, fontWeight: 900, color: SCADA.red }}>
          OVERTIME: 5% – 10% MAX
        </div>
      </div>

      <div
        style={{
          padding: '48px 54px 90px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span
            style={{
              backgroundColor: EDITORIAL.brandBlue,
              color: '#FFFFFF',
              fontFamily: IBM_MONO,
              fontSize: 18,
              fontWeight: 800,
              padding: '8px 16px',
              borderRadius: 8,
            }}
          >
            CMRP 4.5 // GRIDFIX
          </span>
          <span style={{ fontFamily: IBM_MONO, fontSize: 18, fontWeight: 700, color: EDITORIAL.inkMuted }}>
            ELITE BENCHMARKS
          </span>
        </div>

        <div>
          <div style={{ fontSize: 28, fontWeight: 800, color: EDITORIAL.redline, marginBottom: 10 }}>
            احفظ حدود النخبة الأربعة للامتحان!
          </div>
          <h1 style={{ margin: 0, fontSize: 58, lineHeight: 1.15, fontWeight: 900, color: EDITORIAL.ink }}>
            مؤشرات إدارة الأعمال
            <br />
            <span style={{ color: EDITORIAL.brandBlue }}>Wrench Time &amp; PM ±10%</span>
          </h1>
          <p style={{ margin: '18px 0 0', fontSize: 26, fontWeight: 700, color: EDITORIAL.inkMuted }}>
            زمن المفتاح + قاعدة 10% + العمل الإضافي والتقادم
          </p>
        </div>

        <div style={{ display: 'flex', gap: 14, fontSize: 20, fontWeight: 800, color: EDITORIAL.ink }}>
          <span style={{ padding: '10px 16px', borderRadius: 8, backgroundColor: '#E2E8F0' }}>Aging &gt; 90 Days</span>
          <span style={{ padding: '10px 16px', borderRadius: 8, backgroundColor: '#DCFCE7', color: '#166534' }}>
            Planning Variance
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
