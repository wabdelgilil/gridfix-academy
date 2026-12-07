import React from 'react';
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { EditorialSheet } from '../../design/EditorialSheet';
import { EDITORIAL, IBM_MONO, SPRING_CRISP } from '../../design/tokens';

export const Ch03TwoGroups: React.FC<{ subBeats?: Record<string, number> }> = ({ subBeats }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const g1S = spring({ frame: Math.max(0, frame - 10), fps, config: SPRING_CRISP });
  const g2Start = subBeats?.group2 ?? Math.floor(durationInFrames * 0.42);
  const g2S = spring({ frame: Math.max(0, frame - g2Start), fps, config: SPRING_CRISP });

  const pct11 = Math.round(
    interpolate(frame, [15, 65], [0, 11], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
  );
  const pct89 = Math.round(
    interpolate(frame, [g2Start + 5, g2Start + 70], [0, 89], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    }),
  );

  // Live 10x10 = 100-Asset Factory Grid sweeping from 0 -> 11 blue -> +89 red!
  const blueFilled = Math.round(
    interpolate(frame, [18, 95], [0, 11], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
  );
  const redFilled = Math.round(
    interpolate(frame, [g2Start + 8, g2Start + 115], [0, 89], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.quad),
    }),
  );

  const g1Dim = interpolate(frame, [g2Start, g2Start + 18], [1, 0.65], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <EditorialSheet
      courseCode="CMRP 1.1"
      chapterTitle="الانقسام الكبير: 11% مرتبط بالعمر مقابل 89% عشوائي"
      figureCode="FIG 1.2"
      sheetLabel="SHEET 03 / 07"
    >
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'grid',
          gridTemplateColumns: '1fr 0.92fr 1.08fr',
          gap: 26,
          padding: '32px 44px',
        }}
      >
        {/* Column 1 (Right in RTL): 11% Age-Related */}
        <div
          style={{
            border: `1.5px solid ${EDITORIAL.rule}`,
            borderTop: `5px solid ${EDITORIAL.brandBlue}`,
            backgroundColor: EDITORIAL.surface,
            padding: '28px 30px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            opacity: g1S * g1Dim,
          }}
        >
          <div>
            <div style={{ fontFamily: IBM_MONO, fontSize: 14, fontWeight: 700, color: EDITORIAL.brandBlue }}>
              GROUP 01 // PATTERNS A, B, C
            </div>
            <div style={{ fontFamily: IBM_MONO, fontSize: 102, fontWeight: 700, color: EDITORIAL.brandBlue, lineHeight: 1, marginTop: 8 }}>
              {pct11}%
            </div>
            <div style={{ fontSize: 27, fontWeight: 700, marginTop: 10 }}>
              أعطال مرتبطة بالعمر (Age-Related)
            </div>
            <p style={{ fontSize: 20, color: EDITORIAL.inkMuted, lineHeight: 1.6, marginTop: 10 }}>
              أجزاء بسيطة ذات احتكاك مباشر ونقطة تقادم مؤكدة:
              <br />
              <strong style={{ color: EDITORIAL.ink }}>الفرامل • الإطارات • الشفرات • الفلاتر</strong>
            </p>
          </div>
          <div style={{ borderTop: `1.5px solid ${EDITORIAL.brandBlue}`, paddingTop: 12, fontSize: 19, fontWeight: 700, color: EDITORIAL.brandBlue }}>
            ✓ هنا فقط تنجح الصيانة بالزمن (Time-Based PM)
          </div>
        </div>

        {/* Column 2 (Center): Live Animated 100-Asset Factory Matrix (10x10) */}
        <div
          style={{
            backgroundColor: '#FFFFFF',
            border: `1.5px solid ${EDITORIAL.ink}`,
            padding: '24px 26px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 19, fontWeight: 700 }}>محاكاة 100 عطل في مصنعك</span>
            <span style={{ fontFamily: IBM_MONO, fontSize: 14, fontWeight: 700, color: EDITORIAL.inkMuted }}>
              10 × 10 MATRIX
            </span>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(10, 1fr)',
              gap: 8,
              width: '100%',
              maxWidth: 420,
              direction: 'ltr',
            }}
          >
            {Array.from({ length: 100 }, (_, idx) => {
              const isBlue = idx < blueFilled;
              const isRed = idx >= 11 && idx - 11 < redFilled;
              return (
                <div
                  key={idx}
                  style={{
                    aspectRatio: '1',
                    backgroundColor: isBlue
                      ? EDITORIAL.brandBlue
                      : isRed
                        ? EDITORIAL.redline
                        : EDITORIAL.surface,
                    border: `1px solid ${isBlue ? EDITORIAL.brandBlue : isRed ? EDITORIAL.redline : EDITORIAL.rule}`,
                  }}
                />
              );
            })}
          </div>

          <div
            style={{
              width: '100%',
              borderTop: `1px solid ${EDITORIAL.rule}`,
              paddingTop: 12,
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: 16,
              fontWeight: 700,
            }}
          >
            <span style={{ color: EDITORIAL.brandBlue }}>■ {blueFilled} مرتبط بالعمر</span>
            <span style={{ color: EDITORIAL.redline }}>■ {redFilled} عشوائي</span>
          </div>
        </div>

        {/* Column 3 (Left in RTL): 89% Random Failures */}
        <div
          style={{
            border: `2px solid ${EDITORIAL.redline}`,
            borderTop: `6px solid ${EDITORIAL.redline}`,
            backgroundColor: '#FFFFFF',
            padding: '28px 30px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            opacity: g2S,
            transform: `translateY(${interpolate(g2S, [0, 1], [24, 0])}px)`,
          }}
        >
          <div>
            <div style={{ fontFamily: IBM_MONO, fontSize: 14, fontWeight: 700, color: EDITORIAL.redline }}>
              GROUP 02 // PATTERNS D, E, F
            </div>
            <div style={{ fontFamily: IBM_MONO, fontSize: 112, fontWeight: 700, color: EDITORIAL.redline, lineHeight: 0.96, marginTop: 8 }}>
              {pct89}%
            </div>
            <div style={{ fontSize: 28, fontWeight: 700, marginTop: 10 }}>
              أعطال عشوائية (Random Failures)
            </div>
            <p style={{ fontSize: 20, color: EDITORIAL.inkMuted, lineHeight: 1.6, marginTop: 10 }}>
              احتمالية ثابتة أو ذروة خطر فور التركيب والعمرة:
              <br />
              <strong style={{ color: EDITORIAL.ink }}>
                المحركات • الإلكترونيات • الهيدروليك • المعدات الدوارة
              </strong>
            </p>
          </div>
          <div
            style={{
              backgroundColor: EDITORIAL.redlineSoft,
              borderRight: `4px solid ${EDITORIAL.redline}`,
              padding: '12px 16px',
              fontSize: 19,
              fontWeight: 700,
              color: EDITORIAL.redline,
            }}
          >
            ✕ التفكيك بالزمن يرفع الخطر — الحل: المراقبة بالحالة (CBM)
          </div>
        </div>
      </div>
    </EditorialSheet>
  );
};
