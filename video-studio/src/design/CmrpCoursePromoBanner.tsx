import React from 'react';
import { AbsoluteFill } from 'remotion';
import { EDITORIAL, IBM_ARABIC, IBM_MONO, SCADA } from './tokens';

const PILLARS = [
  { name: 'موثوقية المعدات', q: '33 Qs', pct: 86, color: '#38BDF8' },
  { name: 'إدارة العمل والتخطيط', q: '25 Qs', pct: 68, color: SCADA.emerald },
  { name: 'الأعمال والإدارة', q: '22 Qs', pct: 60, color: SCADA.amber },
  { name: 'موثوقية العمليات', q: '16 Qs', pct: 46, color: '#A78BFA' },
  { name: 'التنظيم والقيادة', q: '14 Qs', pct: 40, color: '#F472B6' },
];

export const CmrpCoursePromoBanner: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: EDITORIAL.paper,
        fontFamily: IBM_ARABIC,
        display: 'grid',
        gridTemplateColumns: '0.88fr 1.12fr',
        overflow: 'hidden',
      }}
    >
      {/* Left SCADA Telemetry Panel */}
      <div
        style={{
          backgroundColor: SCADA.bg,
          padding: '36px 34px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          borderRight: `4px solid ${EDITORIAL.brandBlue}`,
          boxSizing: 'border-box',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontFamily: IBM_MONO, fontSize: 15, fontWeight: 800, color: '#38BDF8' }}>
            SMRP // 5 PILLARS
          </span>
          <span
            style={{
              fontFamily: IBM_MONO,
              fontSize: 13,
              fontWeight: 800,
              color: SCADA.emerald,
              backgroundColor: 'rgba(16, 185, 129, 0.14)',
              padding: '4px 10px',
              borderRadius: 6,
            }}
          >
            21 / 21 COMPLETE
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {PILLARS.map((p) => (
            <div
              key={p.name}
              dir="rtl"
              style={{
                backgroundColor: '#151A22',
                border: `1px solid ${SCADA.border}`,
                borderRadius: 10,
                padding: '10px 14px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                <span style={{ fontSize: 17, fontWeight: 700, color: SCADA.text }}>{p.name}</span>
                <span style={{ fontFamily: IBM_MONO, fontSize: 14, fontWeight: 800, color: p.color }}>{p.q}</span>
              </div>
              <div style={{ height: 6, backgroundColor: '#0B0E14', borderRadius: 4, overflow: 'hidden' }}>
                <div style={{ width: `${p.pct}%`, height: '100%', backgroundColor: p.color, borderRadius: 4 }} />
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            backgroundColor: '#151A22',
            borderRadius: 10,
            padding: '12px 16px',
            border: `1px solid ${SCADA.border}`,
          }}
        >
          <span style={{ fontFamily: IBM_MONO, fontSize: 14, fontWeight: 800, color: SCADA.amber }}>
            110 Qs • 150 MIN EXAM SIM
          </span>
          <span style={{ fontFamily: IBM_MONO, fontSize: 14, fontWeight: 800, color: SCADA.emerald }}>
            100% FREE
          </span>
        </div>
      </div>

      {/* Right Editorial Arabic Hero */}
      <div
        dir="rtl"
        style={{
          padding: '40px 44px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          boxSizing: 'border-box',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span
            style={{
              backgroundColor: EDITORIAL.brandBlue,
              color: '#FFFFFF',
              padding: '6px 16px',
              borderRadius: 8,
              fontSize: 17,
              fontWeight: 800,
            }}
          >
            أكاديمية GridFix الهندسية
          </span>
          <span style={{ fontFamily: IBM_MONO, fontSize: 15, fontWeight: 700, color: EDITORIAL.inkMuted }}>
            YOUTUBE + WEB LABS
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ fontFamily: IBM_MONO, fontSize: 16, fontWeight: 800, color: EDITORIAL.brandBlue }}>
            CERTIFIED MAINTENANCE & RELIABILITY PROFESSIONAL
          </div>
          <h1
            style={{
              fontSize: 48,
              fontWeight: 900,
              color: EDITORIAL.ink,
              margin: 0,
              lineHeight: 1.2,
            }}
          >
            كورس التحضير لشهادة CMRP
          </h1>
          <p style={{ fontSize: 22, fontWeight: 600, color: EDITORIAL.inkMuted, margin: 0, lineHeight: 1.5 }}>
            شرح هندسي تطبيقي بالعربية مع مصطلحات الامتحان المعتمدة
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
          {[
            { num: '21', label: 'حلقة يوتيوب' },
            { num: '110', label: 'سؤال محاكي' },
            { num: '5', label: 'ركائز SMRP' },
          ].map((stat) => (
            <div
              key={stat.label}
              style={{
                backgroundColor: EDITORIAL.surface,
                border: `1.5px solid ${EDITORIAL.rule}`,
                borderTop: `4px solid ${EDITORIAL.brandBlue}`,
                borderRadius: 10,
                padding: '12px 10px',
                textAlign: 'center',
              }}
            >
              <div style={{ fontFamily: IBM_MONO, fontSize: 26, fontWeight: 900, color: EDITORIAL.brandBlue }}>
                {stat.num}
              </div>
              <div style={{ fontSize: 16, fontWeight: 700, color: EDITORIAL.ink, marginTop: 2 }}>{stat.label}</div>
            </div>
          ))}
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            backgroundColor: EDITORIAL.brandBlueSoft,
            border: `1.5px solid ${EDITORIAL.brandBlue}`,
            borderRadius: 10,
            padding: '12px 18px',
          }}
        >
          <span style={{ fontSize: 18, fontWeight: 800, color: EDITORIAL.ink }}>
            شاهد الكورس وتدرّب مجاناً الآن
          </span>
          <span style={{ fontFamily: IBM_MONO, fontSize: 16, fontWeight: 800, color: EDITORIAL.brandBlue }}>
            academy.gridfix.net/cmrp
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
