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
import { EDITORIAL, IBM_ARABIC, IBM_MONO, SCADA, SPRING_CRISP } from '../../design/tokens';
import captions from '../../data/cmrp12ShortCaptions.json';

const CLIMAX_FRAME = 403; // Exact Whisper frame of "الإجابة الهندسية القاطعة..."
const CTA_FRAME = 860;

export const ShortCmrp12: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const isDark = frame >= CLIMAX_FRAME;
  const isCta = frame >= CTA_FRAME;

  const progressPct = interpolate(frame, [0, durationInFrames - 1], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const wipePct = interpolate(frame, [CLIMAX_FRAME - 6, CLIMAX_FRAME + 14], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

  const flowRate = Math.round(
    interpolate(frame, [60, CLIMAX_FRAME], [100, 60], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.inOut(Easing.quad),
    }),
  );

  const activeCaption = captions.find((c) => frame >= c.startFrame && frame < c.endFrame);
  const verdictS = spring({
    frame: Math.max(0, frame - CLIMAX_FRAME),
    fps,
    config: { damping: 14, stiffness: 170 },
  });
  const ctaS = spring({ frame: Math.max(0, frame - CTA_FRAME), fps, config: SPRING_CRISP });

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
              CMRP 1.2
            </span>
            <span style={{ fontSize: 26, fontWeight: 700 }}>أكاديمية GridFix</span>
          </div>
          <span style={{ fontFamily: IBM_MONO, fontSize: 20, fontWeight: 700, color: muted }}>
            {darkMode ? 'POINT F: 100x COST' : 'FLOW: ' + flowRate + ' m³/h'}
          </span>
        </div>

        <div style={{ textAlign: 'center', marginTop: 10 }}>
          {!darkMode ? (
            <>
              <div style={{ fontSize: 32, fontWeight: 700, color: EDITORIAL.brandBlue }}>
                فخ هندسي شائع:
              </div>
              <h1 style={{ margin: '10px 0 0', fontSize: 60, fontWeight: 700, lineHeight: 1.26 }}>
                المضخة لسه بتلف...
                <br />
                لكن تصرفها نزل لـ <span style={{ color: EDITORIAL.redline }}>60 m³/h</span>!
              </h1>
            </>
          ) : (
            <div style={{ transform: `scale(${interpolate(verdictS, [0, 1], [1.18, 1])})` }}>
              <div
                style={{
                  display: 'inline-block',
                  backgroundColor: SCADA.red,
                  color: '#FFFFFF',
                  fontFamily: IBM_MONO,
                  fontSize: 68,
                  fontWeight: 700,
                  padding: '8px 42px',
                  lineHeight: 1.15,
                }}
              >
                POINT F!
              </div>
              <div style={{ fontSize: 46, fontWeight: 700, marginTop: 18, lineHeight: 1.3 }}>
                انهيار وظيفي كامل
                <br />
                حتى لو لسه بتلف!
              </div>
            </div>
          )}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22 }}>
          <MachinedPump3D
            impellerDeg={(frame * (darkMode ? 7.5 : 5)) % 360}
            flowOffset={frame * 1.5}
            mode={darkMode ? 'fault' : 'healthy'}
            width={520}
            height={460}
            sensorLabel={darkMode ? 'POINT F REACHED' : `${flowRate} m³/h`}
          />

          <div
            style={{
              width: '88%',
              backgroundColor: darkMode ? SCADA.panel : '#FFFFFF',
              border: `2px solid ${darkMode ? SCADA.red : EDITORIAL.ink}`,
              padding: '18px 26px',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
              <span style={{ fontSize: 22, fontWeight: 700 }}>التصرف الفعلي مقابل المعيار (100 m³/h)</span>
              <span style={{ fontFamily: IBM_MONO, fontSize: 30, fontWeight: 700, color: darkMode ? SCADA.red : EDITORIAL.brandBlue }}>
                {flowRate}%
              </span>
            </div>
            <div style={{ height: 18, width: '100%', backgroundColor: darkMode ? SCADA.recess : EDITORIAL.surface }}>
              <div
                style={{
                  height: '100%',
                  width: `${flowRate}%`,
                  backgroundColor: darkMode ? SCADA.red : EDITORIAL.brandBlue,
                }}
              />
            </div>
          </div>
        </div>

        <div style={{ minHeight: 120, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
          {activeCaption && (
            <div
              style={{
                backgroundColor: darkMode ? 'rgba(15, 23, 42, 0.94)' : EDITORIAL.ink,
                color: '#FFFFFF',
                border: `2px solid ${darkMode ? SCADA.amber : EDITORIAL.brandBlue}`,
                padding: '18px 34px',
                fontSize: 42,
                fontWeight: 700,
                lineHeight: 1.35,
                maxWidth: '94%',
              }}
            >
              {activeCaption.text}
            </div>
          )}
        </div>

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
            }}
          >
            شرح منحنى P-F وقاعدة نصف الفاصل في الفيديو المرتبط 👇
          </div>
        )}
      </AbsoluteFill>
    );
  };

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.paper }}>
      <Audio src={staticFile('audio/cmrp-1-2-master/batch_01.wav')} endAt={1126} />
      {renderContent(false)}
      {wipePct > 0 && (
        <AbsoluteFill style={{ clipPath: `inset(${100 - wipePct}% 0 0 0)` }}>
          <Audio src={staticFile('sfx/shutter.wav')} volume={0.18} />
          {renderContent(true)}
        </AbsoluteFill>
      )}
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
