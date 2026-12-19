import React from 'react';
import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { EDITORIAL, IBM_ARABIC, IBM_MONO, SCADA } from '../../design/tokens';

export const ShortCmrp22: React.FC = () => {
  const frame = useCurrentFrame();
  const isVerdict = frame >= 743;
  const bg = isVerdict ? SCADA.bg : EDITORIAL.paper;
  const fg = isVerdict ? SCADA.text : EDITORIAL.ink;
  const muted = isVerdict ? SCADA.muted : EDITORIAL.inkMuted;
  const badgeColor = isVerdict ? SCADA.red : EDITORIAL.amber;

  const progress = Math.min(100, (frame / 951) * 100);
  const pulse = interpolate(Math.sin(frame * 0.14), [-1, 1], [0.97, 1.03]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: bg,
        color: fg,
        fontFamily: IBM_ARABIC,
        direction: 'rtl',
        padding: '90px 64px 210px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      <Audio src={staticFile('audio/cmrp-2-2-master/master_01.wav')} startFrom={2272} endAt={3223} />
      {frame >= 743 && frame < 773 && <Audio src={staticFile('sfx/shutter.wav')} volume={0.18} />}

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span
          style={{
            fontFamily: IBM_MONO,
            fontSize: 22,
            fontWeight: 800,
            padding: '8px 18px',
            borderRadius: 6,
            backgroundColor: EDITORIAL.brandBlue,
            color: '#FFFFFF',
          }}
        >
          CMRP 2.2
        </span>
        <span style={{ fontSize: 24, fontWeight: 700, color: muted }}>أكاديمية GridFix</span>
      </div>

      <div style={{ textAlign: 'center' }}>
        <div
          style={{
            display: 'inline-block',
            fontFamily: IBM_MONO,
            fontSize: 28,
            fontWeight: 900,
            padding: '10px 26px',
            borderRadius: 8,
            backgroundColor: badgeColor,
            color: '#FFFFFF',
            transform: `scale(${pulse})`,
          }}
        >
          {isVerdict ? 'RPN = 60 • SEVERITY = 10!' : 'RPN = 180 vs RPN = 60'}
        </div>

        <h1 style={{ fontSize: 52, fontWeight: 900, margin: '28px 0 14px', lineHeight: 1.25 }}>
          {isVerdict
            ? 'الشدة 9 أو 10 أولاً دائماً... مهما صغر الرقم!'
            : 'أيهما تعالجه أولاً: عطل RPN = 180 أم RPN = 60؟'}
        </h1>

        <p style={{ fontSize: 32, color: muted, margin: 0, lineHeight: 1.5 }}>
          {isVerdict
            ? 'صمام أمان غلاية ملتصق = انفجار قاتل!'
            : 'تسريب زيت خفيف (180) مقابل صمام غلاية بخار (60)'}
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 20,
          direction: 'ltr',
          fontFamily: IBM_MONO,
        }}
      >
        <div
          style={{
            backgroundColor: isVerdict ? '#171A21' : '#FFFFFF',
            border: `2px solid ${SCADA.emerald}`,
            borderRadius: 14,
            padding: 24,
            textAlign: 'center',
          }}
        >
          <div style={{ fontSize: 18, color: SCADA.emerald, fontWeight: 700 }}>OIL LEAK</div>
          <div style={{ fontSize: 44, fontWeight: 900, margin: '8px 0' }}>180</div>
          <div style={{ fontSize: 20, color: muted }}>S=3 • O=10 • D=6</div>
        </div>
        <div
          style={{
            backgroundColor: isVerdict ? '#2D0D14' : '#FFFFFF',
            border: `3px solid ${SCADA.red}`,
            borderRadius: 14,
            padding: 24,
            textAlign: 'center',
          }}
        >
          <div style={{ fontSize: 18, color: SCADA.red, fontWeight: 700 }}>BOILER PSV</div>
          <div style={{ fontSize: 44, fontWeight: 900, margin: '8px 0', color: SCADA.red }}>60</div>
          <div style={{ fontSize: 20, color: SCADA.red, fontWeight: 800 }}>S=10 (LETHAL)</div>
        </div>
      </div>

      <div
        style={{
          backgroundColor: EDITORIAL.brandBlue,
          color: '#FFFFFF',
          borderRadius: 14,
          padding: '22px 28px',
          textAlign: 'center',
          fontSize: 30,
          fontWeight: 800,
        }}
      >
        شرح FMEA وفخ RPN الكامل في الفيديو المرتبط 👇
      </div>

      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 8,
          backgroundColor: 'rgba(128,128,128,0.2)',
        }}
      >
        <div style={{ width: `${progress}%`, height: '100%', backgroundColor: badgeColor }} />
      </div>
    </AbsoluteFill>
  );
};
