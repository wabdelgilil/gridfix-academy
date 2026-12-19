import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { EditorialSheet } from '../../design/EditorialSheet';
import { EDITORIAL, IBM_MONO } from '../../design/tokens';

const STATIONS = [
  { name: '1. الغسيل', rate: '120 → 160', note: 'طاقة فائضة', bottleneck: false },
  { name: '2. التعبئة', rate: '80 b/min', note: 'نقطة الاختناق!', bottleneck: true },
  { name: '3. التغطية', rate: '110 b/min', note: 'طاقة فائضة', bottleneck: false },
  { name: '4. التغليف', rate: '130 b/min', note: 'المخرجات = 80', bottleneck: false },
];

export const Ch01HookBottleneck: React.FC<{ subBeats?: Record<string, number> }> = () => {
  const frame = useCurrentFrame();
  const op = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <EditorialSheet
      courseCode="CMRP 3.1"
      chapterTitle="المعضلة: لماذا لا يزيد رفع سرعة الغسيل مبيعات المصنع زجاجة واحدة؟"
      figureCode="FIG 3.1.1"
      sheetLabel="SHEET 01 / 06"
      referenceNote="GOLDRATT TOC • PROCESS RELIABILITY"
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
            السلسلة بقوة أضعف حلقاتها — خط التعبئة (4 محطات)
          </h1>
          <div
            style={{
              padding: '12px 22px',
              backgroundColor: EDITORIAL.redline,
              color: '#FFFFFF',
              borderRadius: 10,
              fontFamily: IBM_MONO,
              fontSize: 26,
              fontWeight: 900,
            }}
          >
            OUTPUT = 80 b/min
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20, flex: 1 }}>
          {STATIONS.map((s) => (
            <div
              key={s.name}
              style={{
                backgroundColor: s.bottleneck ? '#FFF5F5' : '#FFFFFF',
                border: `2.5px solid ${s.bottleneck ? EDITORIAL.redline : EDITORIAL.rule}`,
                borderTop: `8px solid ${s.bottleneck ? EDITORIAL.redline : EDITORIAL.brandBlue}`,
                borderRadius: 12,
                padding: 24,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ fontSize: 28, fontWeight: 800 }}>{s.name}</div>
              <div
                style={{
                  fontFamily: IBM_MONO,
                  fontSize: 34,
                  fontWeight: 900,
                  color: s.bottleneck ? EDITORIAL.redline : EDITORIAL.brandBlue,
                  direction: 'ltr',
                }}
              >
                {s.rate}
              </div>
              <div
                style={{
                  backgroundColor: s.bottleneck ? EDITORIAL.redline : EDITORIAL.paper,
                  color: s.bottleneck ? '#FFFFFF' : EDITORIAL.inkMuted,
                  borderRadius: 8,
                  padding: 14,
                  fontSize: 20,
                  fontWeight: 800,
                }}
              >
                {s.note}
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            backgroundColor: '#FFFFFF',
            border: `2px solid ${EDITORIAL.ink}`,
            borderRadius: 10,
            padding: '18px 26px',
            fontSize: 23,
            fontWeight: 700,
          }}
        >
          شراء ماكينة غسيل جديدة بـ $200,000 لا يزيد المبيعات زجاجة واحدة — بل يكدّس المخزون (WIP) قبل التعبئة!
        </div>
      </div>
    </EditorialSheet>
  );
};
