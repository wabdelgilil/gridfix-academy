import React from 'react';
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { MONO_FONT, SPRING_SMOOTH, SPRING_SNAPPY, THEME } from '../theme';

export const Scene04StrategyPivot: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const formulaSpring = spring({ frame, fps, config: SPRING_SNAPPY });
  const oldBoxSpring = spring({ frame: Math.max(0, frame - 26), fps, config: SPRING_SMOOTH });
  const pivotStart = Math.floor(durationInFrames * 0.36);
  const newBoxSpring = spring({
    frame: Math.max(0, frame - pivotStart),
    fps,
    config: { damping: 14, stiffness: 120, mass: 0.9 },
  });

  // Animated strike-through line on old Time-Based PM box
  const strikeProgress = interpolate(frame, [pivotStart - 8, pivotStart + 12], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Traveling glowing energy pulse along connector (RTL: from right to left)
  const pulseX = interpolate((frame * 4.5) % 140, [0, 140], [140, 0]);

  // Digital reliability gauge needle sweep (from 42% up to 96%)
  const gaugePct = interpolate(frame, [pivotStart + 12, pivotStart + 65], [42, 96], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const needleAngle = interpolate(gaugePct, [0, 100], [-90, 90]);

  // Live animated vibration waveform SVG points
  const wavePoints = Array.from({ length: 44 }, (_, i) => {
    const x = i * 8;
    const phase = frame * 0.32 + i * 0.55;
    const y = 32 + Math.sin(phase) * 14 + Math.sin(phase * 2.3) * 6;
    return `${x},${y.toFixed(1)}`;
  }).join(' ');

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
      {/* Top Color-Coded Equation Banner */}
      <div
        style={{
          background: 'rgba(15, 23, 42, 0.86)',
          border: `1.5px solid ${THEME.accent}`,
          borderRadius: 22,
          padding: '22px 34px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          boxShadow: `0 0 36px rgba(56, 189, 248, 0.16)`,
          transform: `translateY(${interpolate(formulaSpring, [0, 1], [-28, 0])}px)`,
          opacity: formulaSpring,
        }}
      >
        <div>
          <div style={{ fontSize: 20, fontWeight: 700, color: THEME.accent }}>
            المعيار الهندسي الفاصل لاختيار استراتيجية الصيانة
          </div>
          <div style={{ fontSize: 32, fontWeight: 900, marginTop: 4 }}>
            الاحتمالية الشرطية لحدوث العطل (Conditional Failure Probability)
          </div>
        </div>

        {/* Color-Coded Formula Box (LTR) */}
        <div
          style={{
            direction: 'ltr',
            fontFamily: MONO_FONT,
            fontSize: 30,
            fontWeight: 700,
            background: '#020617',
            border: `1px solid ${THEME.surfaceBorder}`,
            borderRadius: 16,
            padding: '16px 28px',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <span style={{ color: THEME.emerald }}>λ(t)</span>
          <span style={{ color: THEME.textMuted }}>=</span>
          <span style={{ color: THEME.accent }}>f(t)</span>
          <span style={{ color: THEME.textMuted }}>/</span>
          <span style={{ color: THEME.amber }}>R(t)</span>
        </div>
      </div>

      {/* Interactive Decision Pivot Flow */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
          width: '100%',
        }}
      >
        {/* Old Strategy: Time-Based PM (Dims & Gets Crossed Out) */}
        <div
          style={{
            flex: 0.92,
            background: THEME.surface,
            border: `2px solid ${THEME.danger}`,
            borderRadius: 24,
            padding: '32px 30px',
            position: 'relative',
            opacity: oldBoxSpring * interpolate(strikeProgress, [0, 1], [1, 0.55]),
            transform: `translateX(${interpolate(oldBoxSpring, [0, 1], [40, 0])}px)`,
          }}
        >
          <div
            style={{
              display: 'inline-block',
              fontSize: 18,
              fontWeight: 800,
              color: THEME.danger,
              background: THEME.dangerSoft,
              padding: '6px 14px',
              borderRadius: 999,
              marginBottom: 14,
            }}
          >
            النهج التقليدي المكلف ✕
          </div>
          <div style={{ fontSize: 30, fontWeight: 900, marginBottom: 14 }}>
            التفكيك بالتقويم الزمني (Time-Based PM)
          </div>
          <ul
            style={{
              margin: 0,
              paddingRight: 22,
              fontSize: 22,
              color: THEME.textSecondary,
              lineHeight: 1.7,
            }}
          >
            <li>فتح معدات سليمة قبل أوانها</li>
            <li>استنزاف الميزانية وقطع الغيار</li>
            <li>رفع خطر وفيات الرضع (68%)</li>
          </ul>

          {/* Animated Diagonal Red Strike Line */}
          {strikeProgress > 0 && (
            <svg
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                pointerEvents: 'none',
              }}
              viewBox="0 0 400 280"
              preserveAspectRatio="none"
            >
              <line
                x1="28"
                y1="252"
                x2={28 + 344 * strikeProgress}
                y2={252 - 224 * strikeProgress}
                stroke={THEME.danger}
                strokeWidth="7"
                strokeLinecap="round"
                opacity="0.85"
              />
            </svg>
          )}
        </div>

        {/* Glowing Animated Flow Connector (RTL Arrow) */}
        <div style={{ width: 140, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg width="140" height="70" viewBox="0 0 140 70">
            <line
              x1="130"
              y1="35"
              x2="16"
              y2="35"
              stroke={THEME.emerald}
              strokeWidth="4"
              strokeDasharray="8 6"
              opacity="0.7"
            />
            <polygon points="10,35 28,24 28,46" fill={THEME.emerald} />
            {/* Traveling Glowing Pulse */}
            <circle cx={pulseX} cy="35" r="8" fill="#6ee7b7" />
            <circle cx={pulseX} cy="35" r="16" fill={THEME.emerald} opacity="0.3" />
          </svg>
        </div>

        {/* New Strategy: Condition-Based Monitoring (CBM) with Live Wave & Gauge */}
        <div
          style={{
            flex: 1.35,
            background: 'rgba(15, 23, 42, 0.9)',
            border: `2.5px solid ${THEME.emerald}`,
            borderRadius: 26,
            padding: '32px 34px',
            boxShadow: `0 0 50px ${THEME.emeraldGlow}`,
            transform: `scale(${interpolate(newBoxSpring, [0, 1], [0.92, 1])})`,
            opacity: newBoxSpring,
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <span
                style={{
                  display: 'inline-block',
                  fontSize: 18,
                  fontWeight: 800,
                  color: THEME.emerald,
                  background: THEME.emeraldSoft,
                  padding: '6px 16px',
                  borderRadius: 999,
                  marginBottom: 10,
                }}
              >
                الخيار الهندسي الأمثل ✓
              </span>
              <div style={{ fontSize: 32, fontWeight: 900, color: THEME.textPrimary }}>
                المراقبة المشروطة بالحالة (CBM / PdM)
              </div>
            </div>

            {/* Live Sweeping Digital Reliability Gauge */}
            <svg width="170" height="106" viewBox="0 0 170 106">
              <path
                d="M 20 88 A 65 65 0 0 1 150 88"
                fill="none"
                stroke="rgba(148, 163, 184, 0.2)"
                strokeWidth="14"
                strokeLinecap="round"
              />
              <path
                d="M 20 88 A 65 65 0 0 1 150 88"
                fill="none"
                stroke={THEME.emerald}
                strokeWidth="14"
                strokeLinecap="round"
                strokeDasharray="205"
                strokeDashoffset={205 * (1 - gaugePct / 100)}
              />
              <g transform={`rotate(${needleAngle} 85 88)`}>
                <line
                  x1="85"
                  y1="88"
                  x2="85"
                  y2="34"
                  stroke={THEME.textPrimary}
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <circle cx="85" cy="88" r="7" fill={THEME.emerald} />
              </g>
              <text
                x="85"
                y="76"
                textAnchor="middle"
                fill={THEME.emerald}
                fontSize="22"
                fontFamily={MONO_FONT}
                fontWeight="700"
              >
                {Math.round(gaugePct)}%
              </text>
            </svg>
          </div>

          {/* Live Animated Vibration Waveform Telemetry */}
          <div
            style={{
              background: '#020617',
              border: '1px solid rgba(16, 185, 129, 0.3)',
              borderRadius: 16,
              padding: '14px 20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 20,
            }}
          >
            <div>
              <div style={{ fontSize: 19, fontWeight: 800, color: THEME.emerald }}>
                تحليل الاهتزازات والتصوير الحراري
              </div>
              <div style={{ fontSize: 16, color: THEME.textMuted, fontFamily: MONO_FONT }}>
                VIBRATION • THERMOGRAPHY • OIL ANALYSIS
              </div>
            </div>
            <svg width="344" height="64" viewBox="0 0 344 64">
              <polyline
                fill="none"
                stroke={THEME.emerald}
                strokeWidth="3.5"
                strokeLinejoin="round"
                points={wavePoints}
              />
            </svg>
          </div>

          <div
            style={{
              display: 'flex',
              gap: 14,
              fontSize: 20,
              fontWeight: 700,
              color: THEME.textPrimary,
            }}
          >
            <div
              style={{
                flex: 1,
                background: THEME.emeraldSoft,
                borderRadius: 12,
                padding: '12px 16px',
                textAlign: 'center',
              }}
            >
              توفير ميزانية الصيانة
            </div>
            <div
              style={{
                flex: 1,
                background: THEME.accentSoft,
                borderRadius: 12,
                padding: '12px 16px',
                textAlign: 'center',
                color: THEME.accent,
              }}
            >
              مضاعفة موثوقية الأصول
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
