import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { MONO_FONT, SPRING_SMOOTH, SPRING_SNAPPY, THEME } from '../theme';

export const Scene02SplitData: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const headerSpring = spring({ frame, fps, config: SPRING_SNAPPY });

  // Beat 1: 11% Age-Related card appears at frame 24
  const card1Start = 24;
  const card1Spring = spring({
    frame: Math.max(0, frame - card1Start),
    fps,
    config: SPRING_SMOOTH,
  });

  // Beat 2: 89% Random Failures card explodes in around 48% of scene
  const card2Start = Math.floor(durationInFrames * 0.45);
  const card2Spring = spring({
    frame: Math.max(0, frame - card2Start),
    fps,
    config: { damping: 14, stiffness: 130, mass: 0.9 },
  });

  // Progressive focus: dim Card 1 to 0.6 when Card 2 enters
  const card1Dim = interpolate(frame, [card2Start, card2Start + 15], [1, 0.6], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Rolling counter values
  const pct11 = Math.round(
    interpolate(frame, [card1Start + 6, card1Start + 38], [0, 11], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }),
  );

  const pct89 = Math.round(
    interpolate(frame, [card2Start + 6, card2Start + 42], [0, 89], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }),
  );

  // Split proportion bar animation
  const bar11Width = interpolate(frame, [card1Start + 10, card1Start + 42], [0, 11], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const bar89Width = interpolate(frame, [card2Start + 10, card2Start + 46], [0, 89], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        gap: 34,
        padding: '0 20px',
      }}
    >
      {/* Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          transform: `translateY(${interpolate(headerSpring, [0, 1], [-24, 0])}px)`,
          opacity: headerSpring,
        }}
      >
        <div>
          <div style={{ fontSize: 22, fontWeight: 700, color: THEME.accent }}>
            دراسة نولان وهيب التاريخية — United Airlines / FAA (1978)
          </div>
          <h2 style={{ margin: '6px 0 0', fontSize: 48, fontWeight: 900 }}>
            انقسام الأعطال في المعدات الصناعية الحديثة
          </h2>
        </div>
        <div
          style={{
            fontFamily: MONO_FONT,
            fontSize: 20,
            fontWeight: 700,
            color: THEME.textSecondary,
            background: THEME.surface,
            border: `1px solid ${THEME.surfaceBorder}`,
            padding: '12px 22px',
            borderRadius: 14,
          }}
        >
          NOWLAN &amp; HEAP BENCHMARK
        </div>
      </div>

      {/* Split-Screen Cards */}
      <div style={{ display: 'flex', gap: 36, width: '100%' }}>
        {/* Card 1: 11% Age-Related */}
        <div
          style={{
            flex: 1,
            background: THEME.surface,
            border: `2px solid ${THEME.amber}`,
            borderRadius: 26,
            padding: '38px 40px',
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
            transform: `translateY(${interpolate(card1Spring, [0, 1], [60, 0])}px) scale(${interpolate(card1Spring, [0, 1], [0.94, 1])})`,
            opacity: card1Spring * card1Dim,
            boxShadow: '0 24px 60px rgba(0, 0, 0, 0.45)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
            <span
              style={{
                fontSize: 22,
                fontWeight: 800,
                color: THEME.amber,
                background: THEME.amberSoft,
                padding: '8px 18px',
                borderRadius: 999,
              }}
            >
              المجموعة الأولى • مرتبط بالعمر
            </span>
            <span
              style={{
                fontFamily: MONO_FONT,
                fontSize: 96,
                fontWeight: 700,
                color: THEME.amber,
                lineHeight: 1,
              }}
            >
              {pct11}%
            </span>
          </div>

          <div style={{ fontSize: 30, fontWeight: 800, color: THEME.textPrimary }}>
            الأعطال المرتبطة بالتقادم والاحتكاك (Age-Related)
          </div>

          <div style={{ fontSize: 24, color: THEME.textSecondary, lineHeight: 1.55 }}>
            أجزاء ميكانيكية بسيطة لها نقطة تآكل واضحة:
            <br />
            <strong style={{ color: THEME.textPrimary }}>
              الإطارات • بطانات الفرامل • الفلاتر • السيور
            </strong>
          </div>

          <div
            style={{
              marginTop: 'auto',
              background: 'rgba(245, 158, 11, 0.12)',
              borderRadius: 14,
              padding: '14px 20px',
              fontSize: 22,
              fontWeight: 700,
              color: THEME.amber,
            }}
          >
            ✓ هنا فقط تنجح الصيانة الوقائية بالتقويم الزمني (Time-Based PM)
          </div>
        </div>

        {/* Card 2: 89% Random Failures */}
        <div
          style={{
            flex: 1.15,
            background: 'rgba(15, 23, 42, 0.85)',
            border: `2px solid ${THEME.danger}`,
            borderRadius: 26,
            padding: '38px 40px',
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
            transform: `translateY(${interpolate(card2Spring, [0, 1], [60, 0])}px) scale(${interpolate(card2Spring, [0, 1], [0.92, 1])})`,
            opacity: card2Spring,
            boxShadow: `0 0 55px ${THEME.dangerGlow}`,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
            <span
              style={{
                fontSize: 22,
                fontWeight: 800,
                color: THEME.danger,
                background: THEME.dangerSoft,
                padding: '8px 18px',
                borderRadius: 999,
              }}
            >
              المجموعة الثانية • عشوائية تماماً
            </span>
            <span
              style={{
                fontFamily: MONO_FONT,
                fontSize: 108,
                fontWeight: 700,
                color: THEME.danger,
                lineHeight: 1,
                textShadow: `0 0 28px ${THEME.dangerGlow}`,
              }}
            >
              {pct89}%
            </span>
          </div>

          <div style={{ fontSize: 30, fontWeight: 800, color: THEME.textPrimary }}>
            الأعطال العشوائية غير المرتبطة بالعمر (Random Failures)
          </div>

          <div style={{ fontSize: 24, color: THEME.textSecondary, lineHeight: 1.55 }}>
            احتمالية الفشل ثابتة أو ترتفع بعد التركيب مباشرة:
            <br />
            <strong style={{ color: THEME.textPrimary }}>
              الإلكترونيات • الأنظمة الهيدروليكية • المعدات الدوارة المعقدة
            </strong>
          </div>

          <div
            style={{
              marginTop: 'auto',
              background: THEME.dangerSoft,
              borderRadius: 14,
              padding: '14px 20px',
              fontSize: 22,
              fontWeight: 700,
              color: '#fda4af',
            }}
          >
            ✕ التفكيك بالتقويم الزمني هنا لا يفيد... بل يرفع خطر الانهيار!
          </div>
        </div>
      </div>

      {/* Animated Proportional Comparison Bar */}
      <div
        style={{
          width: '100%',
          background: 'rgba(15, 23, 42, 0.8)',
          border: `1px solid ${THEME.surfaceBorder}`,
          borderRadius: 18,
          padding: '16px 22px',
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
        }}
      >
        <div
          style={{
            height: 28,
            width: '100%',
            borderRadius: 14,
            overflow: 'hidden',
            display: 'flex',
            background: 'rgba(148, 163, 184, 0.14)',
          }}
        >
          <div
            style={{
              width: `${bar11Width}%`,
              height: '100%',
              background: `linear-gradient(90deg, #d97706, ${THEME.amber})`,
            }}
          />
          <div
            style={{
              width: `${bar89Width}%`,
              height: '100%',
              background: `linear-gradient(90deg, #e11d48, ${THEME.danger})`,
              boxShadow: `0 0 24px ${THEME.dangerGlow}`,
            }}
          />
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: 18,
            fontWeight: 700,
            color: THEME.textSecondary,
          }}
        >
          <span style={{ color: THEME.amber }}>11% مرتبط بالعمر (A, B, C)</span>
          <span style={{ color: THEME.danger }}>89% عشوائي وغير مرتبط بالعمر (D, E, F)</span>
        </div>
      </div>
    </div>
  );
};
