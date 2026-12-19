import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { EditorialSheet } from '../../design/EditorialSheet';
import { EDITORIAL, IBM_MONO } from '../../design/tokens';

export const Ch01HookWeibull: React.FC<{ subBeats?: Record<string, number> }> = () => {
  const frame = useCurrentFrame();
  const op = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <EditorialSheet
      courseCode="CMRP 2.4"
      chapterTitle="المعضلة: كيف يحدد رقم واحد (β) التكتيك الذي ينجح والذي يهدر المال؟"
      figureCode="FIG 2.4.1"
      sheetLabel="SHEET 01 / 07"
      referenceNote="WALODDI WEIBULL • RELIABILITY MIX"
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
          <div>
            <div style={{ fontFamily: IBM_MONO, fontSize: 15, color: EDITORIAL.brandBlue }}>
              01 // ONE PARAMETER TO RULE MAINTENANCE TACTICS
            </div>
            <h1 style={{ margin: '6px 0 0', fontSize: 42, fontWeight: 800 }}>
              هل الاستبدال الدوري المبكر يرفع الموثوقية دائماً؟
            </h1>
          </div>
          <div
            style={{
              padding: '12px 24px',
              backgroundColor: EDITORIAL.ink,
              color: '#FFFFFF',
              borderRadius: 10,
              fontFamily: IBM_MONO,
              fontSize: 32,
              fontWeight: 900,
            }}
          >
            β & η
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 22, flex: 1 }}>
          {[
            {
              b: 'β < 1',
              title: 'وفيات الرضع (0.65)',
              verdict: 'الصيانة بالزمن ضارة!',
              color: EDITORIAL.redline,
              bg: '#FFF5F5',
            },
            {
              b: 'β = 1',
              title: 'فشل عشوائي (1.0)',
              verdict: 'الاستبدال المجدول هدر!',
              color: EDITORIAL.brandBlue,
              bg: '#EFF6FF',
            },
            {
              b: 'β > 1',
              title: 'تآكل مرتبط بالعمر (3.8)',
              verdict: 'هنا فقط ينجح PM بالزمن!',
              color: EDITORIAL.emerald,
              bg: '#ECFDF5',
            },
          ].map((c) => (
            <div
              key={c.b}
              style={{
                backgroundColor: c.bg,
                border: `2.5px solid ${c.color}`,
                borderRadius: 12,
                padding: 28,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ fontFamily: IBM_MONO, fontSize: 46, fontWeight: 900, color: c.color }}>
                {c.b}
              </div>
              <h2 style={{ margin: 0, fontSize: 28, fontWeight: 800 }}>{c.title}</h2>
              <div
                style={{
                  backgroundColor: '#FFFFFF',
                  border: `1.5px solid ${c.color}`,
                  borderRadius: 8,
                  padding: 16,
                  fontSize: 21,
                  fontWeight: 800,
                  color: c.color,
                }}
              >
                {c.verdict}
              </div>
            </div>
          ))}
        </div>
      </div>
    </EditorialSheet>
  );
};
