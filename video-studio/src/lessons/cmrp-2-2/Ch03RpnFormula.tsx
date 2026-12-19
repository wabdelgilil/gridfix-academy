import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { EditorialSheet } from '../../design/EditorialSheet';
import { EDITORIAL, IBM_MONO } from '../../design/tokens';

const EXAMPLES = [
  { name: 'المحمل الرئيسي', calc: '8 × 6 × 3', rpn: 144, action: 'حساس اهتزاز + فحص زيت كل 15 يوم' },
  { name: 'مانع التسرب الميكانيكي', calc: '10 × 2 × 4', rpn: 80, action: 'إعادة تصميم لنظام مزدوج بسائل حاجز' },
  { name: 'صمام أمان ملتصق', calc: '10 × 2 × 8', rpn: 160, action: 'اختبار معايرة دوري كل 6 أشهر' },
  { name: 'فلتر الهواء', calc: '3 × 7 × 2', rpn: 42, action: 'تنظيف أسبوعي واستبدال عند ΔP = 0.5 بار' },
];

export const Ch03RpnFormula: React.FC<{ subBeats?: Record<string, number> }> = ({
  subBeats,
}) => {
  const frame = useCurrentFrame();
  const examplesStart = subBeats?.examples ?? 750;
  const showExamples = frame >= examplesStart;

  return (
    <EditorialSheet
      courseCode="CMRP 2.2"
      chapterTitle="حساب رقم أولوية المخاطر (RPN = S × O × D)"
      figureCode="FIG 2.2.3"
      sheetLabel="SHEET 03 / 07"
      referenceNote="RISK PRIORITY NUMBER // 1 TO 1000"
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
          gap: 24,
        }}
      >
        <div
          style={{
            backgroundColor: '#FFFFFF',
            border: `2px solid ${EDITORIAL.ink}`,
            borderRadius: 10,
            padding: '18px 28px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div style={{ fontSize: 30, fontWeight: 800 }}>معادلة أولوية المخاطر (1 إلى 1000):</div>
          <div style={{ fontFamily: IBM_MONO, fontSize: 28, fontWeight: 900, direction: 'ltr' }}>
            <span style={{ color: EDITORIAL.ink }}>RPN = </span>
            <span style={{ color: EDITORIAL.redline }}>S (1..10)</span>
            <span> × </span>
            <span style={{ color: EDITORIAL.amber }}>O (1..10)</span>
            <span> × </span>
            <span style={{ color: EDITORIAL.brandBlue }}>D (1..10)</span>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 20 }}>
          {[
            { code: 'S // SEVERITY', title: 'الشدة', desc: '1 = لا أثر • 10 = كارثة بشرية بدون إنذار', color: EDITORIAL.redline },
            { code: 'O // OCCURRENCE', title: 'معدل الحدوث', desc: '1 = نادر للغاية • 10 = مستمر وشبه حتمي', color: EDITORIAL.amber },
            { code: 'D // DETECTION', title: 'صعوبة الكشف', desc: '1 = كشف فوري مضمون • 10 = عطل مخفي تماماً', color: EDITORIAL.brandBlue },
          ].map((v) => (
            <div
              key={v.code}
              style={{
                backgroundColor: '#FFFFFF',
                border: `1.5px solid ${EDITORIAL.rule}`,
                borderTop: `6px solid ${v.color}`,
                borderRadius: 10,
                padding: 22,
              }}
            >
              <div style={{ fontFamily: IBM_MONO, fontSize: 14, color: v.color, fontWeight: 700 }}>{v.code}</div>
              <h3 style={{ margin: '8px 0 6px', fontSize: 26, fontWeight: 800 }}>{v.title}</h3>
              <p style={{ margin: 0, fontSize: 19, color: EDITORIAL.inkMuted }}>{v.desc}</p>
            </div>
          ))}
        </div>

        {/* Real Pump Table Examples */}
        <div
          style={{
            flex: 1,
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 16,
            opacity: interpolate(frame, [examplesStart - 20, examplesStart + 15], [0.2, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
          }}
        >
          {EXAMPLES.map((ex) => (
            <div
              key={ex.name}
              style={{
                backgroundColor: '#FFFFFF',
                border: `1.5px solid ${showExamples ? EDITORIAL.ink : EDITORIAL.rule}`,
                borderRadius: 10,
                padding: '18px 22px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <div>
                <div style={{ fontSize: 23, fontWeight: 800 }}>{ex.name}</div>
                <div style={{ fontSize: 18, color: EDITORIAL.inkMuted, marginTop: 4 }}>{ex.action}</div>
              </div>
              <div style={{ textAlign: 'left', direction: 'ltr' }}>
                <div style={{ fontFamily: IBM_MONO, fontSize: 15, color: EDITORIAL.inkMuted }}>{ex.calc}</div>
                <div style={{ fontFamily: IBM_MONO, fontSize: 28, fontWeight: 900, color: EDITORIAL.brandBlue }}>
                  {ex.rpn}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </EditorialSheet>
  );
};
