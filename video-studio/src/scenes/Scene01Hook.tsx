import React from 'react';
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { MONO_FONT, SPRING_SMOOTH, SPRING_SNAPPY, THEME } from '../theme';

export const Scene01Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Staggered entrance springs
  const badgeSpring = spring({ frame, fps, config: SPRING_SNAPPY });
  const titleSpring = spring({ frame: Math.max(0, frame - 10), fps, config: SPRING_SMOOTH });
  const questionSpring = spring({ frame: Math.max(0, frame - 42), fps, config: SPRING_SMOOTH });

  // Climax "لأ!" punch appears in the last ~25% of the hook scene
  const verdictStart = Math.floor(durationInFrames * 0.72);
  const verdictSpring = spring({
    frame: Math.max(0, frame - verdictStart),
    fps,
    config: { damping: 12, stiffness: 180, mass: 0.7 },
  });

  // Rotating pump impeller angle (continuous motion!)
  const impellerDeg = (frame * 5.5) % 360;
  // Subtle pulsing warning ring around the pump
  const pulseScale = 1 + Math.sin(frame / 10) * 0.06;
  const pulseOpacity = interpolate(Math.sin(frame / 10), [-1, 1], [0.25, 0.7]);

  // Dim the question card slightly when the final verdict hits
  const questionDim = interpolate(frame, [verdictStart, verdictStart + 12], [1, 0.6], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 60,
        padding: '0 24px',
      }}
    >
      {/* Right Column (RTL): Kinetic Arabic Copy */}
      <div style={{ flex: 1.25, display: 'flex', flexDirection: 'column', gap: 28 }}>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 12,
            alignSelf: 'flex-start',
            background: THEME.accentSoft,
            border: `1px solid ${THEME.accent}`,
            borderRadius: 999,
            padding: '10px 24px',
            transform: `translateY(${interpolate(badgeSpring, [0, 1], [24, 0])}px)`,
            opacity: badgeSpring,
          }}
        >
          <span style={{ fontSize: 22, fontWeight: 700, color: THEME.accent }}>
            كورس هندسة الصيانة والموثوقية (CMRP)
          </span>
        </div>

        <h1
          style={{
            margin: 0,
            fontSize: 66,
            fontWeight: 900,
            lineHeight: 1.22,
            color: THEME.textPrimary,
            transform: `translateY(${interpolate(titleSpring, [0, 1], [36, 0])}px)`,
            opacity: titleSpring,
          }}
        >
          أنماط الأعطال ونظرية التقادم
          <span
            style={{
              display: 'block',
              fontFamily: MONO_FONT,
              fontSize: 26,
              fontWeight: 700,
              color: THEME.accent,
              marginTop: 10,
              letterSpacing: 1,
            }}
          >
            FAILURE PATTERNS &amp; THE SIX CURVES
          </span>
        </h1>

        {/* Question Card */}
        <div
          style={{
            background: THEME.surface,
            border: `1px solid ${THEME.surfaceBorder}`,
            borderRight: `6px solid ${THEME.accent}`,
            borderRadius: 20,
            padding: '28px 34px',
            transform: `translateX(${interpolate(questionSpring, [0, 1], [50, 0])}px)`,
            opacity: questionSpring * questionDim,
            boxShadow: '0 24px 60px rgba(0,0,0,0.45)',
          }}
        >
          <div style={{ fontSize: 22, color: THEME.accent, fontWeight: 700, marginBottom: 10 }}>
            السؤال الذي غيّر هندسة الموثوقية:
          </div>
          <div style={{ fontSize: 34, fontWeight: 700, lineHeight: 1.45, color: THEME.textPrimary }}>
            طلمبة شغالة بقالها 5 سنين بدون مشاكل...
            <br />
            هل فكّها لعمل <span style={{ color: THEME.amber }}>عمرة وقائية</span> هيطوّل عمرها؟
          </div>
        </div>

        {/* Dramatic Verdict Stamp */}
        {frame >= verdictStart && (
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 20,
              alignSelf: 'flex-start',
              background: THEME.dangerSoft,
              border: `2px solid ${THEME.danger}`,
              borderRadius: 20,
              padding: '18px 36px',
              boxShadow: `0 0 40px ${THEME.dangerGlow}`,
              transform: `scale(${interpolate(verdictSpring, [0, 1], [1.45, 1])})`,
              opacity: verdictSpring,
            }}
          >
            <span style={{ fontSize: 52, fontWeight: 900, color: THEME.danger }}>
              لأ!
            </span>
            <span style={{ fontSize: 28, fontWeight: 700, color: THEME.textPrimary }}>
              الأرقام الهندسية أثبتت العكس تماماً
            </span>
          </div>
        )}
      </div>

      {/* Left Column (RTL): Animated Vector Centrifugal Pump Blueprint */}
      <div
        style={{
          flex: 0.85,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
        }}
      >
        <svg width="520" height="520" viewBox="0 0 520 520">
          <defs>
            <radialGradient id="pumpGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={THEME.accent} stopOpacity="0.32" />
              <stop offset="100%" stopColor={THEME.accent} stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Outer Pulsing Telemetry Ring */}
          <circle
            cx="260"
            cy="260"
            r="220"
            fill="url(#pumpGlow)"
            opacity={pulseOpacity}
            transform={`translate(260 260) scale(${pulseScale}) translate(-260 -260)`}
          />
          <circle
            cx="260"
            cy="260"
            r="210"
            fill="none"
            stroke={THEME.accent}
            strokeWidth="2"
            strokeDasharray="10 10"
            opacity="0.45"
            transform={`rotate(${-frame * 0.4} 260 260)`}
          />

          {/* Pump Discharge Pipe (Top) */}
          <rect
            x="230"
            y="42"
            width="60"
            height="90"
            rx="6"
            fill="rgba(15, 23, 42, 0.9)"
            stroke={THEME.accent}
            strokeWidth="4"
          />
          {/* Animated Flow Arrows upward */}
          {[0, 1, 2].map((i) => {
            const yPos = 115 - ((frame * 2.2 + i * 28) % 75);
            return (
              <path
                key={i}
                d={`M 250 ${yPos} L 260 ${yPos - 12} L 270 ${yPos}`}
                fill="none"
                stroke="#7dd3fc"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            );
          })}

          {/* Pump Volute Casing */}
          <circle
            cx="260"
            cy="260"
            r="142"
            fill="rgba(15, 23, 42, 0.88)"
            stroke={THEME.accent}
            strokeWidth="5"
          />
          <circle
            cx="260"
            cy="260"
            r="116"
            fill="none"
            stroke="rgba(56, 189, 248, 0.35)"
            strokeWidth="2"
          />

          {/* Rotating Impeller Blades */}
          <g transform={`rotate(${impellerDeg} 260 260)`}>
            {[0, 60, 120, 180, 240, 300].map((angle) => (
              <path
                key={angle}
                d="M 260 260 Q 290 210 345 200"
                fill="none"
                stroke={frame >= verdictStart ? THEME.danger : THEME.accent}
                strokeWidth="8"
                strokeLinecap="round"
                transform={`rotate(${angle} 260 260)`}
              />
            ))}
            <circle
              cx="260"
              cy="260"
              r="30"
              fill="#0f172a"
              stroke={frame >= verdictStart ? THEME.danger : THEME.accent}
              strokeWidth="5"
            />
            <circle cx="260" cy="260" r="10" fill={THEME.textPrimary} />
          </g>

          {/* Status Telemetry Badge inside SVG */}
          <g transform="translate(135, 435)">
            <rect
              x="0"
              y="0"
              width="250"
              height="48"
              rx="12"
              fill="rgba(15, 23, 42, 0.9)"
              stroke={frame >= verdictStart ? THEME.danger : THEME.emerald}
              strokeWidth="2"
            />
            <text
              x="125"
              y="31"
              textAnchor="middle"
              fill={frame >= verdictStart ? THEME.danger : THEME.emerald}
              fontSize="20"
              fontFamily={MONO_FONT}
              fontWeight="700"
            >
              {frame >= verdictStart ? 'RISK: OVERHAUL SHOCK' : 'STATUS: 5 YRS STABLE'}
            </text>
          </g>
        </svg>
      </div>
    </div>
  );
};
