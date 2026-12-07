import React from 'react';
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { EditorialSheet } from '../../design/EditorialSheet';
import { EDITORIAL, IBM_MONO, SPRING_CRISP } from '../../design/tokens';

export const Ch02PFCurveAnatomy: React.FC<{ subBeats?: Record<string, number> }> = ({ subBeats }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const act2Start = subBeats?.act2 ?? Math.floor(durationInFrames * 0.62);
  const activeAct = frame < act2Start ? 1 : 2;

  const curveProg = interpolate(frame, [15, 165], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const act2Local = Math.max(0, frame - act2Start);
  const act2S = spring({ frame: act2Local, fps, config: SPRING_CRISP });
  const PATH_LEN = 1100;

  return (
    <EditorialSheet
      courseCode="CMRP 1.2"
      chapterTitle="تشريح منحنى P-F: من الإنذار المبكر إلى الانهيار"
      figureCode={`FIG 2.1.${activeAct}`}
      sheetLabel="SHEET 02 / 07"
      referenceNote="SMRP PILLAR 3 • P-F INTERVAL"
    >
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '26px 46px',
          gap: 20,
        }}
      >
        {/* 2-Act Strip */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          {[
            { num: '01', label: 'تشريح النقطة P والنقطة F والفاصل الزمني (مهلة الفشل)' },
            { num: '02', label: 'اختلاف طول الفاصل الزمني P-F بين المعدات الصناعية' },
          ].map((tab, i) => {
            const isNow = activeAct === i + 1;
            return (
              <div
                key={tab.num}
                style={{
                  borderTop: `${isNow ? 4 : 1.5}px solid ${isNow ? EDITORIAL.brandBlue : EDITORIAL.rule}`,
                  paddingTop: 10,
                  opacity: isNow ? 1 : 0.45,
                  display: 'flex',
                  gap: 10,
                  alignItems: 'center',
                }}
              >
                <span style={{ fontFamily: IBM_MONO, fontSize: 15, fontWeight: 700, color: EDITORIAL.brandBlue }}>
                  {tab.num}
                </span>
                <span style={{ fontSize: 18, fontWeight: isNow ? 700 : 500 }}>{tab.label}</span>
              </div>
            );
          })}
        </div>

        {/* ACT 1: Live Animated P-F Curve Anatomy */}
        {activeAct === 1 && (
          <div style={{ flex: 1, display: 'flex', gap: 32 }}>
            <div
              style={{
                width: '38%',
                borderLeft: `1.5px solid ${EDITORIAL.rule}`,
                paddingLeft: 28,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 16,
              }}
            >
              <div style={{ borderRight: `4px solid ${EDITORIAL.brandBlue}`, backgroundColor: '#FFFFFF', padding: '18px 22px' }}>
                <div style={{ fontFamily: IBM_MONO, fontSize: 15, fontWeight: 700, color: EDITORIAL.brandBlue }}>
                  POINT P // POTENTIAL FAILURE
                </div>
                <div style={{ fontSize: 23, fontWeight: 700, marginTop: 4 }}>نقطة العطل المحتمل (P)</div>
                <p style={{ margin: '6px 0 0', fontSize: 19, color: EDITORIAL.inkMuted, lineHeight: 1.55 }}>
                  أول لحظة يُرصد فيها خلل مجهري بالأجهزة بينما المعدة تعمل بكامل طاقتها.
                </p>
              </div>

              <div style={{ borderRight: `4px solid ${EDITORIAL.redline}`, backgroundColor: '#FFFFFF', padding: '18px 22px' }}>
                <div style={{ fontFamily: IBM_MONO, fontSize: 15, fontWeight: 700, color: EDITORIAL.redline }}>
                  POINT F // FUNCTIONAL FAILURE
                </div>
                <div style={{ fontSize: 23, fontWeight: 700, marginTop: 4 }}>نقطة الانهيار الوظيفي (F)</div>
                <p style={{ margin: '6px 0 0', fontSize: 19, color: EDITORIAL.inkMuted, lineHeight: 1.55 }}>
                  لحظة عجز المعدة عن أداء وظيفتها بالمستوى المطلوب معيارياً.
                </p>
              </div>

              <div style={{ borderRight: `4px solid ${EDITORIAL.emerald}`, backgroundColor: EDITORIAL.emeraldSoft, padding: '18px 22px' }}>
                <div style={{ fontSize: 21, fontWeight: 700, color: EDITORIAL.emerald }}>
                  القيمة الحقيقية للفاصل P-F:
                </div>
                <div style={{ fontSize: 19, fontWeight: 600, marginTop: 4, lineHeight: 1.5 }}>
                  لا يوقف التدهور الفيزيائي... بل <strong>يشتري الوقت</strong> لطلب القطع وجدولة توقف مخطط هادئ!
                </div>
              </div>
            </div>

            {/* Live Drawn P-F Curve Plot */}
            <div
              style={{
                flex: 1,
                backgroundColor: '#FFFFFF',
                border: `1.5px solid ${EDITORIAL.rule}`,
                padding: '22px 28px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
              }}
            >
              <svg width="100%" height="540" viewBox="0 0 920 500" style={{ direction: 'ltr' }}>
                {/* Shaded P-F Interval Band */}
                {curveProg > 0.35 && (
                  <rect
                    x="375"
                    y="60"
                    width="355"
                    height="365"
                    fill="rgba(20, 130, 219, 0.08)"
                    opacity={interpolate(curveProg, [0.35, 0.7], [0, 1])}
                  />
                )}

                <line x1="85" y1="425" x2="875" y2="425" stroke={EDITORIAL.ink} strokeWidth="2.5" />
                <line x1="85" y1="425" x2="85" y2="45" stroke={EDITORIAL.ink} strokeWidth="2.5" />

                {/* Functional Failure Horizontal Spec Line */}
                <line x1="85" y1="335" x2="865" y2="335" stroke={EDITORIAL.redline} strokeWidth="1.5" strokeDasharray="6 6" />
                <text x="100" y="325" fill={EDITORIAL.redline} fontSize="15" fontFamily={IBM_MONO} fontWeight="700">
                  MINIMUM ACCEPTABLE PERFORMANCE
                </text>

                {/* Main P-F Degradation Curve */}
                <path
                  d="M 95 110 L 340 110 C 460 112, 600 175, 730 335 C 770 382, 795 405, 835 420"
                  fill="none"
                  stroke={EDITORIAL.ink}
                  strokeWidth="6"
                  strokeDasharray={PATH_LEN}
                  strokeDashoffset={PATH_LEN * (1 - curveProg)}
                />

                {/* Point P Marker */}
                {curveProg > 0.35 && (
                  <g>
                    <line x1="375" y1="115" x2="375" y2="425" stroke={EDITORIAL.brandBlue} strokeWidth="2" strokeDasharray="5 5" />
                    <circle cx="375" cy="115" r="11" fill={EDITORIAL.brandBlue} stroke="#FFFFFF" strokeWidth="3" />
                    <rect x="330" y="58" width="90" height="36" fill={EDITORIAL.brandBlue} />
                    <text x="375" y="82" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontFamily={IBM_MONO} fontWeight="700">
                      POINT P
                    </text>
                  </g>
                )}

                {/* Point F Marker */}
                {curveProg > 0.8 && (
                  <g>
                    <line x1="730" y1="335" x2="730" y2="425" stroke={EDITORIAL.redline} strokeWidth="2" strokeDasharray="5 5" />
                    <circle cx="730" cy="335" r="11" fill={EDITORIAL.redline} stroke="#FFFFFF" strokeWidth="3" />
                    <rect x="748" y="310" width="95" height="36" fill={EDITORIAL.redline} />
                    <text x="795" y="334" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontFamily={IBM_MONO} fontWeight="700">
                      POINT F
                    </text>
                  </g>
                )}

                {/* Double-Headed P-F Interval Dimension Arrow */}
                {curveProg > 0.85 && (
                  <g>
                    <line x1="382" y1="220" x2="722" y2="220" stroke={EDITORIAL.brandBlue} strokeWidth="3" />
                    <rect x="462" y="198" width="180" height="42" fill="#FFFFFF" stroke={EDITORIAL.brandBlue} strokeWidth="2" />
                    <text x="552" y="225" textAnchor="middle" fill={EDITORIAL.brandBlue} fontSize="18" fontFamily={IBM_MONO} fontWeight="700">
                      P-F INTERVAL
                    </text>
                  </g>
                )}

                <text x="480" y="472" textAnchor="middle" fill={EDITORIAL.inkMuted} fontSize="18" fontFamily={IBM_MONO} fontWeight="700">
                  OPERATING TIME →
                </text>
                <text x="36" y="235" textAnchor="middle" fill={EDITORIAL.ink} fontSize="18" fontFamily={IBM_MONO} fontWeight="700" transform="rotate(-90 36 235)">
                  ASSET CONDITION ↑
                </text>
              </svg>
            </div>
          </div>
        )}

        {/* ACT 2: P-F Interval Comparison Across 3 Real Industrial Assets */}
        {activeAct === 2 && (
          <div
            style={{
              flex: 1,
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: 28,
              opacity: act2S,
            }}
          >
            {[
              {
                tag: 'SLOW ROTATING BEARING',
                asset: 'المحامل بطيئة الدوران',
                span: '2 – 6 شهور',
                barPct: 92,
                color: EDITORIAL.emerald,
                note: 'مهلة طويلة تتيح التخطيط المريح وطلب قطع الغيار قبل التوقف بأسابيع.',
              },
              {
                tag: 'INDUSTRIAL EXHAUST FAN',
                asset: 'مراوح السحب الصناعية',
                span: '2 – 4 أسابيع',
                barPct: 55,
                color: EDITORIAL.brandBlue,
                note: 'تتطلب جولات قياس اهتزاز منتظمة كل 7 إلى 15 يوماً كحد أقصى.',
              },
              {
                tag: 'ABRASIVE SLURRY PUMP',
                asset: 'مضخات السوائل الكاشطة',
                span: 'ساعات معدودة',
                barPct: 18,
                color: EDITORIAL.redline,
                note: 'الجولات اليدوية لا تكفي هنا — تتطلب حساسات مراقبة متصلة لحظياً (Online CBM).',
              },
            ].map((item, idx) => {
              const s = spring({ frame: Math.max(0, act2Local - idx * 14), fps, config: SPRING_CRISP });
              return (
                <div
                  key={item.tag}
                  style={{
                    backgroundColor: '#FFFFFF',
                    border: `1.5px solid ${EDITORIAL.rule}`,
                    borderTop: `6px solid ${item.color}`,
                    padding: '32px 30px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    opacity: s,
                  }}
                >
                  <div>
                    <div style={{ fontFamily: IBM_MONO, fontSize: 14, fontWeight: 700, color: item.color }}>
                      {item.tag}
                    </div>
                    <h3 style={{ margin: '10px 0 0', fontSize: 32, fontWeight: 700 }}>{item.asset}</h3>
                    <div style={{ fontSize: 48, fontWeight: 700, color: item.color, marginTop: 22 }}>
                      {item.span}
                    </div>
                    <div style={{ height: 14, width: '100%', backgroundColor: EDITORIAL.surface, marginTop: 18 }}>
                      <div
                        style={{
                          height: '100%',
                          width: `${interpolate(s, [0, 1], [0, item.barPct])}%`,
                          backgroundColor: item.color,
                        }}
                      />
                    </div>
                  </div>
                  <p style={{ fontSize: 21, color: EDITORIAL.inkMuted, lineHeight: 1.6, margin: 0 }}>
                    {item.note}
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </EditorialSheet>
  );
};
