import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Easing,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { MachinedPump3D } from '../../design/MachinedPump3D';
import { SteelGauge3D } from '../../design/SteelGauge3D';
import { EDITORIAL, IBM_ARABIC, IBM_MONO, SCADA, SPRING_CRISP } from '../../design/tokens';
import captions from '../../data/cmrp11ShortCaptions.json';

const CLIMAX_FRAME = 696; // Exact Whisper frame of "لأ!"
const CTA_FRAME = 1020;

export const ShortCmrp11: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const isDark = frame >= CLIMAX_FRAME;
  const isCta = frame >= CTA_FRAME;

  const progressPct = interpolate(frame, [0, durationInFrames - 1], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Smooth vertical wipe from Editorial Light -> Matte SCADA Dark on "لأ!"
  const wipePct = interpolate(frame, [CLIMAX_FRAME - 6, CLIMAX_FRAME + 14], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

  const gaugeVal = isDark
    ? interpolate(frame, [CLIMAX_FRAME, CLIMAX_FRAME + 55], [94, 54], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: Easing.out(Easing.cubic),
      })
    : 94;

  const activeCaption = captions.find((c) => frame >= c.startFrame && frame < c.endFrame);
  const verdictS = spring({
    frame: Math.max(0, frame - CLIMAX_FRAME),
    fps,
    config: { damping: 14, stiffness: 170 },
  });
  const ctaS = spring({
    frame: Math.max(0, frame - CTA_FRAME),
    fps,
    config: SPRING_CRISP,
  });

  const renderContent = (darkMode: boolean) => {
    const bg = darkMode ? SCADA.bg : EDITORIAL.paper;
    const ink = darkMode ? SCADA.text : EDITORIAL.ink;
    const muted = darkMode ? SCADA.muted : EDITORIAL.inkMuted;
    const rule = darkMode ? SCADA.border : EDITORIAL.rule;
    const grid = darkMode ? SCADA.grid : EDITORIAL.grid;

    return (
      <AbsoluteFill
        style={{
          backgroundColor: bg,
          color: ink,
          fontFamily: IBM_ARABIC,
          direction: 'rtl',
          backgroundImage: `
            linear-gradient(to right, ${grid} 1px, transparent 1px),
            linear-gradient(to bottom, ${grid} 1px, transparent 1px)
          `,
          backgroundSize: '44px 44px',
          padding: '96px 58px 260px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        {/* Top Brand & Course Header (Mobile Safe Zone) */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: `2px solid ${rule}`,
            paddingBottom: 20,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <span
              style={{
                backgroundColor: darkMode ? SCADA.red : EDITORIAL.brandBlue,
                color: '#FFFFFF',
                fontFamily: IBM_MONO,
                fontSize: 24,
                fontWeight: 700,
                padding: '6px 16px',
              }}
            >
              CMRP 1.1
            </span>
            <span style={{ fontSize: 26, fontWeight: 700 }}>أكاديمية GridFix</span>
          </div>
          <span style={{ fontFamily: IBM_MONO, fontSize: 20, fontWeight: 700, color: muted }}>
            {darkMode ? 'OVERHAUL RISK' : '5 YRS STABLE'}
          </span>
        </div>

        {/* Center Hero Headline */}
        <div style={{ textAlign: 'center', marginTop: 10 }}>
          {!darkMode ? (
            <>
              <div style={{ fontSize: 32, fontWeight: 700, color: EDITORIAL.brandBlue }}>
                معضلة هندسة الصيانة:
              </div>
              <h1 style={{ margin: '10px 0 0', fontSize: 64, fontWeight: 700, lineHeight: 1.25 }}>
                طلمبة شغالة 5 سنين...
                <br />
                هل تفكّها لعمل <span style={{ color: EDITORIAL.redline }}>عمرة وقائية</span>؟
              </h1>
            </>
          ) : (
            <div style={{ transform: `scale(${interpolate(verdictS, [0, 1], [1.18, 1])})` }}>
              <div
                style={{
                  display: 'inline-block',
                  backgroundColor: SCADA.red,
                  color: '#FFFFFF',
                  fontSize: 78,
                  fontWeight: 700,
                  padding: '6px 46px',
                  lineHeight: 1.15,
                }}
              >
                لأ!
              </div>
              <div style={{ fontSize: 48, fontWeight: 700, marginTop: 18, lineHeight: 1.3 }}>
                <span style={{ fontFamily: IBM_MONO, color: SCADA.amber }}>68%</span> من الأعطال سببها
                <br />
                التفكيك غير المبرر!
              </div>
            </div>
          )}
        </div>

        {/* Center 3D Machined Pump + Steel Gauge Assembly */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 20,
          }}
        >
          <MachinedPump3D
            impellerDeg={(frame * (darkMode ? 8 : 5)) % 360}
            flowOffset={frame * 1.6}
            mode={darkMode ? 'fault' : 'healthy'}
            width={540}
            height={480}
            sensorLabel={darkMode ? 'INFANT MORTALITY' : 'NOMINAL 5 YRS'}
          />

          {darkMode && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 28,
                backgroundColor: SCADA.panel,
                border: `1.5px solid ${SCADA.border}`,
                padding: '14px 32px',
              }}
            >
              <SteelGauge3D value={gaugeVal} size={140} idSuffix="short11" />
              <div>
                <div style={{ fontSize: 22, color: SCADA.muted }}>موثوقية الطلمبة بعد العمرة</div>
                <div style={{ fontFamily: IBM_MONO, fontSize: 52, fontWeight: 700, color: SCADA.red }}>
                  {Math.round(gaugeVal)}%
                </div>
              </div>
            </div>
          )}
        </div>

        {/* High-Contrast Synced Arabic Captions (Mobile Safe Zone) */}
        <div
          style={{
            minHeight: 120,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
          }}
        >
          {activeCaption && (
            <div
              style={{
                backgroundColor: darkMode ? 'rgba(15, 23, 42, 0.94)' : EDITORIAL.ink,
                color: '#FFFFFF',
                border: `2px solid ${darkMode ? SCADA.amber : EDITORIAL.brandBlue}`,
                padding: '18px 34px',
                fontSize: 44,
                fontWeight: 700,
                lineHeight: 1.35,
                maxWidth: '94%',
              }}
            >
              {activeCaption.text}
            </div>
          )}
        </div>

        {/* Final Related-Video CTA pointing down to YouTube Related Video Link */}
        {isCta && (
          <div
            style={{
              backgroundColor: EDITORIAL.brandBlue,
              color: '#FFFFFF',
              padding: '20px 30px',
              textAlign: 'center',
              fontSize: 32,
              fontWeight: 700,
              opacity: ctaS,
              transform: `translateY(${interpolate(ctaS, [0, 1], [20, 0])}px)`,
            }}
          >
            الشرح الكامل للمنحنيات الستة في الفيديو المرتبط 👇
          </div>
        )}
      </AbsoluteFill>
    );
  };

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.paper }}>
      {/* Reuses cached Batch 1 audio (0s..43.43s) — ZERO extra TTS quota! */}
      <Audio src={staticFile('audio/cmrp-1-1-master/batch_01.wav')} endAt={1303} />

      {/* Light Editorial Base */}
      {renderContent(false)}

      {/* Smooth Vertical Shutter Wipe into Matte SCADA Dark on Climax */}
      {wipePct > 0 && (
        <AbsoluteFill style={{ clipPath: `inset(${100 - wipePct}% 0 0 0)` }}>
          {renderContent(true)}
        </AbsoluteFill>
      )}

      {/* Top Progress Hairline */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 10,
          backgroundColor: 'rgba(15, 23, 42, 0.15)',
          zIndex: 50,
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${progressPct}%`,
            backgroundColor: isDark ? SCADA.amber : EDITORIAL.brandBlue,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
