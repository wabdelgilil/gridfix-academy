import React from 'react';
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { MONO_FONT, SPRING_SMOOTH, SPRING_SNAPPY, THEME } from '../theme';

const ALL_SIX_CURVES = [
  { code: 'A', label: 'حوض الاستحمام', pct: '4%', d: 'M 10 12 Q 24 52 50 50 L 92 50 Q 112 48 126 10', color: THEME.amber },
  { code: 'B', label: 'تآكل صريح', pct: '2%', d: 'M 10 52 L 85 52 Q 110 50 126 10', color: THEME.amber },
  { code: 'C', label: 'إجهاد تدريجي', pct: '5%', d: 'M 10 54 L 126 18', color: THEME.amber },
  { code: 'D', label: 'بداية منخفضة', pct: '7%', d: 'M 10 58 Q 34 28 70 28 L 126 28', color: THEME.accent },
  { code: 'E', label: 'عشوائي تام', pct: '14%', d: 'M 10 34 L 126 34', color: THEME.accent },
  { code: 'F', label: 'وفيات الرضع', pct: '68%', d: 'M 10 8 Q 30 46 66 46 L 126 46', color: THEME.danger },
];

export const Scene03SixCurves: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const headerSpring = spring({ frame, fps, config: SPRING_SNAPPY });

  // Phase 1: Draw Bathtub Curve A (4%)
  const curveAStart = 18;
  const curveAProgress = interpolate(frame, [curveAStart, curveAStart + 58], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // Phase 2: Draw Infant Mortality Curve F (68%) around 40% of scene
  const curveFStart = Math.floor(durationInFrames * 0.36);
  const curveFProgress = interpolate(frame, [curveFStart, curveFStart + 62], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // Phase 3: Highlight root causes of Infant Mortality
  const causesStart = Math.floor(durationInFrames * 0.64);
  const causesSpring = spring({
    frame: Math.max(0, frame - causesStart),
    fps,
    config: SPRING_SMOOTH,
  });

  // Pulsing danger zone glow for Infant Mortality
  const dangerPulse = 0.22 + Math.sin(frame / 8) * 0.1;

  // Approximate path lengths for crisp stroke-dashoffset animation
  const PATH_LEN = 900;

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: 20,
        padding: '4px 16px',
      }}
    >
      {/* Top Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          opacity: headerSpring,
          transform: `translateY(${interpolate(headerSpring, [0, 1], [-18, 0])}px)`,
        }}
      >
        <div>
          <div style={{ fontSize: 20, fontWeight: 700, color: THEME.accent }}>
            الأنماط الفيزيائية الستة للأعطال — THE 6 FAILURE CURVES
          </div>
          <h2 style={{ margin: '4px 0 0', fontSize: 44, fontWeight: 900 }}>
            الصدمة الكبرى: حوض الاستحمام <span style={{ color: THEME.amber }}>4%</span> مقابل وفيات الرضع{' '}
            <span style={{ color: THEME.danger }}>68%</span>
          </h2>
        </div>
      </div>

      {/* Main Split Stage: Large Animated Plot + Right Causes Panel */}
      <div style={{ display: 'flex', gap: 32, flex: 1, minHeight: 0 }}>
        {/* Live Animated SVG Coordinate System */}
        <div
          style={{
            flex: 1.55,
            background: 'rgba(15, 23, 42, 0.82)',
            border: `1px solid ${THEME.surfaceBorder}`,
            borderRadius: 24,
            padding: '22px 26px',
            display: 'flex',
            flexDirection: 'column',
            position: 'relative',
          }}
        >
          <svg width="100%" height="100%" viewBox="0 0 860 440">
            <defs>
              <linearGradient id="dangerZoneGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor={THEME.danger} stopOpacity="0.45" />
                <stop offset="100%" stopColor={THEME.danger} stopOpacity="0" />
              </linearGradient>
              <filter id="neonGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Horizontal Grid Lines */}
            {[90, 170, 250, 330].map((y) => (
              <line
                key={y}
                x1="90"
                y1={y}
                x2="810"
                y2={y}
                stroke="rgba(148, 163, 184, 0.14)"
                strokeWidth="1.5"
                strokeDasharray="6 6"
              />
            ))}

            {/* Infant Mortality Pulsing Danger Zone (appears with Curve F) */}
            {frame >= curveFStart && (
              <rect
                x="92"
                y="46"
                width="210"
                height="324"
                fill="url(#dangerZoneGrad)"
                opacity={dangerPulse * curveFProgress}
              />
            )}

            {/* Axes */}
            <line x1="90" y1="370" x2="815" y2="370" stroke="#94a3b8" strokeWidth="3" />
            <line x1="90" y1="370" x2="90" y2="42" stroke="#94a3b8" strokeWidth="3" />

            {/* Axis Labels */}
            <text
              x="450"
              y="416"
              textAnchor="middle"
              fill={THEME.textSecondary}
              fontSize="20"
              fontWeight="700"
            >
              العمر التشغيلي للمعدة — Operating Age (t)
            </text>
            <text
              x="44"
              y="210"
              textAnchor="middle"
              fill={THEME.accent}
              fontSize="22"
              fontFamily={MONO_FONT}
              fontWeight="700"
              transform="rotate(-90 44 210)"
            >
              λ(t) Failure Rate
            </text>

            {/* Curve A: Bathtub Curve (4%) */}
            <path
              d="M 102 125 C 145 275, 220 285, 310 285 L 610 285 C 695 285, 745 220, 790 85"
              fill="none"
              stroke={THEME.amber}
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={PATH_LEN}
              strokeDashoffset={PATH_LEN * (1 - curveAProgress)}
              opacity={frame >= curveFStart ? 0.55 : 1}
              filter="url(#neonGlow)"
            />

            {/* Curve A Label Badge */}
            {curveAProgress > 0.7 && (
              <g opacity={interpolate(curveAProgress, [0.7, 1], [0, 1])}>
                <rect
                  x="560"
                  y="70"
                  width="225"
                  height="54"
                  rx="12"
                  fill="rgba(15, 23, 42, 0.92)"
                  stroke={THEME.amber}
                  strokeWidth="2"
                />
                <text
                  x="672"
                  y="104"
                  textAnchor="middle"
                  fill={THEME.amber}
                  fontSize="22"
                  fontWeight="800"
                >
                  Pattern A (4%) فقط!
                </text>
              </g>
            )}

            {/* Curve F: Infant Mortality (68%) */}
            {frame >= curveFStart && (
              <path
                d="M 102 68 C 145 220, 215 242, 340 242 L 790 242"
                fill="none"
                stroke={THEME.danger}
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={PATH_LEN}
                strokeDashoffset={PATH_LEN * (1 - curveFProgress)}
                filter="url(#neonGlow)"
              />
            )}

            {/* Curve F Hero Callout */}
            {curveFProgress > 0.45 && (
              <g opacity={interpolate(curveFProgress, [0.45, 0.85], [0, 1])}>
                <rect
                  x="130"
                  y="56"
                  width="315"
                  height="68"
                  rx="14"
                  fill="rgba(244, 63, 94, 0.2)"
                  stroke={THEME.danger}
                  strokeWidth="2.5"
                />
                <text
                  x="287"
                  y="86"
                  textAnchor="middle"
                  fill="#fda4af"
                  fontSize="22"
                  fontWeight="900"
                >
                  Pattern F: وفيات الرضع (68%)
                </text>
                <text
                  x="287"
                  y="112"
                  textAnchor="middle"
                  fill={THEME.textPrimary}
                  fontSize="16"
                  fontWeight="600"
                >
                  ذروة الخطر فور التركيب أو العمرة!
                </text>
              </g>
            )}
          </svg>
        </div>

        {/* Side Panel: Root Causes of Infant Mortality */}
        <div
          style={{
            flex: 0.95,
            background: THEME.surface,
            border: `1px solid ${frame >= causesStart ? THEME.danger : THEME.surfaceBorder}`,
            borderRadius: 24,
            padding: '28px 30px',
            display: 'flex',
            flexDirection: 'column',
            gap: 18,
            boxShadow: frame >= causesStart ? `0 0 38px ${THEME.dangerGlow}` : 'none',
          }}
        >
          <div style={{ fontSize: 24, fontWeight: 900, color: THEME.danger }}>
            لماذا 68% من الأعطال «وفيات رضع»؟
          </div>
          <div style={{ fontSize: 19, color: THEME.textSecondary, lineHeight: 1.5 }}>
            الأعطال المستحثة بالتدخل البشري أثناء الفك والتركيب:
          </div>

          {[
            { icon: '01', title: 'أخطاء المحاذاة بالليزر (Misalignment)', delay: 0 },
            { icon: '02', title: 'التشحيم الزائد وخنق المحامل (Over-greasing)', delay: 12 },
            { icon: '03', title: 'دخول الأتربة والرطوبة أثناء فتح المعدة', delay: 24 },
          ].map((item) => {
            const s = spring({
              frame: Math.max(0, frame - (causesStart + item.delay)),
              fps,
              config: SPRING_SNAPPY,
            });
            return (
              <div
                key={item.icon}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                  background: 'rgba(244, 63, 94, 0.1)',
                  border: '1px solid rgba(244, 63, 94, 0.3)',
                  borderRadius: 14,
                  padding: '16px 18px',
                  transform: `translateX(${interpolate(s, [0, 1], [-30, 0])}px)`,
                  opacity: s,
                }}
              >
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 20,
                    fontWeight: 700,
                    color: THEME.danger,
                    background: 'rgba(15, 23, 42, 0.85)',
                    padding: '6px 12px',
                    borderRadius: 10,
                  }}
                >
                  {item.icon}
                </span>
                <span style={{ fontSize: 20, fontWeight: 700, color: THEME.textPrimary }}>
                  {item.title}
                </span>
              </div>
            );
          })}

          <div
            style={{
              marginTop: 'auto',
              opacity: causesSpring,
              fontSize: 19,
              fontWeight: 700,
              color: THEME.accent,
              background: THEME.accentSoft,
              padding: '12px 16px',
              borderRadius: 12,
              textAlign: 'center',
            }}
          >
            كل تفكيك غير مبرر = مجازفة هندسية!
          </div>
        </div>
      </div>

      {/* Bottom Mini-Strip of All 6 Curves (A through F) */}
      <div style={{ display: 'flex', gap: 14 }}>
        {ALL_SIX_CURVES.map((c, idx) => {
          const isHighlighted =
            (c.code === 'A' && frame >= curveAStart && frame < curveFStart) ||
            (c.code === 'F' && frame >= curveFStart);
          const itemSpring = spring({
            frame: Math.max(0, frame - idx * 5),
            fps,
            config: SPRING_SNAPPY,
          });
          return (
            <div
              key={c.code}
              style={{
                flex: 1,
                background: isHighlighted ? 'rgba(30, 41, 59, 0.95)' : 'rgba(15, 23, 42, 0.7)',
                border: `1.5px solid ${isHighlighted ? c.color : THEME.surfaceBorder}`,
                borderRadius: 14,
                padding: '10px 14px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 6,
                opacity: itemSpring * (isHighlighted ? 1 : 0.72),
                transform: `scale(${isHighlighted ? 1.04 : 1})`,
                boxShadow: isHighlighted ? `0 0 22px ${c.color}55` : 'none',
              }}
            >
              <div
                style={{
                  width: '100%',
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontFamily: MONO_FONT,
                  fontSize: 17,
                  fontWeight: 700,
                  color: c.color,
                }}
              >
                <span>{c.code}</span>
                <span>{c.pct}</span>
              </div>
              <svg width="136" height="62" viewBox="0 0 136 66">
                <line x1="8" y1="60" x2="128" y2="60" stroke="#475569" strokeWidth="1.5" />
                <line x1="8" y1="60" x2="8" y2="6" stroke="#475569" strokeWidth="1.5" />
                <path d={c.d} fill="none" stroke={c.color} strokeWidth="3.5" strokeLinecap="round" />
              </svg>
              <span style={{ fontSize: 15, fontWeight: 700, color: THEME.textSecondary }}>
                {c.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
