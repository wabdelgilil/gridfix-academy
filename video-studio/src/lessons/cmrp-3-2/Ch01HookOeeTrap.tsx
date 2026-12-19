import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { EditorialSheet } from '../../design/EditorialSheet';
import { EDITORIAL, IBM_MONO } from '../../design/tokens';

export const Ch01HookOeeTrap: React.FC<{ subBeats?: Record<string, number> }> = () => {
  const frame = useCurrentFrame();
  const op = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <EditorialSheet
      courseCode="CMRP 3.2"
      chapterTitle="المعضلة: إتاحة 95% وجودة 98%... فلماذا OEE = 58% فقط؟"
      figureCode="FIG 3.2.1"
      sheetLabel="SHEET 01 / 05"
      referenceNote="NAKAJIMA TPM • OEE SERIAL PRODUCT"
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          flex: 1,
          width: '100%',
          height: '100%',
          padding: 28,
          boxSizing: 'border-box',
          opacity: op,
          gap: 28,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1 style={{ margin: 0, fontSize: 42, fontWeight: 800 }}>
            كفاءة المعدات الكلية (OEE) حاصل ضرب متتالٍ لا متوسط حسابي!
          </h1>
          <div
            style={{
              padding: '12px 22px',
              backgroundColor: EDITORIAL.ink,
              color: '#FFFFFF',
              borderRadius: 10,
              fontFamily: IBM_MONO,
              fontSize: 26,
              fontWeight: 900,
            }}
          >
            OEE = A × P × Q
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 20, flex: 1 }}>
          {[
            { label: 'AVAILABILITY', val: '95%', color: EDITORIAL.brandBlue, bg: '#EFF6FF' },
            { label: 'PERFORMANCE', val: '62%!', color: EDITORIAL.redline, bg: '#FFF5F5' },
            { label: 'QUALITY', val: '98%', color: EDITORIAL.emerald, bg: '#ECFDF5' },
            { label: 'TOTAL OEE', val: '58%', color: EDITORIAL.amber, bg: '#FFFBEB' },
          ].map((c) => (
            <div
              key={c.label}
              style={{
                backgroundColor: c.bg,
                border: `2.5px solid ${c.color}`,
                borderRadius: 12,
                padding: 26,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ fontFamily: IBM_MONO, fontSize: 16, fontWeight: 800, color: c.color }}>
                {c.label}
              </div>
              <div style={{ fontFamily: IBM_MONO, fontSize: 56, fontWeight: 900, color: c.color }}>
                {c.val}
              </div>
              <div style={{ fontSize: 19, fontWeight: 700, color: EDITORIAL.inkMuted }}>
                {c.label === 'PERFORMANCE' ? 'انهيار بسبب التوقفات الدقيقة!' : 'عامل مضروب'}
              </div>
            </div>
          ))}
        </div>
      </div>
    </EditorialSheet>
  );
};
