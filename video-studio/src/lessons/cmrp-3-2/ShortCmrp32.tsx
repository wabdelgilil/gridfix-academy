import React from 'react';
import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { EDITORIAL, IBM_ARABIC, IBM_MONO, SCADA } from '../../design/tokens';

const CH01_FRAMES = 912;
const REVEAL_FRAME = Math.round(CH01_FRAMES * 0.5);

export const ShortCmrp32: React.FC = () => {
  const frame = useCurrentFrame();
  const isReveal = frame >= REVEAL_FRAME;
  const bg = isReveal ? SCADA.bg : EDITORIAL.paper;
  const fg = isReveal ? SCADA.text : EDITORIAL.ink;
  const muted = isReveal ? SCADA.muted : EDITORIAL.inkMuted;
  const badgeColor = isReveal ? SCADA.red : EDITORIAL.amber;

  const progress = Math.min(100, (frame / CH01_FRAMES) * 100);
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
      <Audio src={staticFile('audio/cmrp-3-2-master/master_01.wav')} endAt={CH01_FRAMES} />
      {frame >= REVEAL_FRAME && frame < REVEAL_FRAME + 30 && <Audio src={staticFile('sfx/shutter.wav')} volume={0.18} />}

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
          CMRP 3.2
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
          {isReveal ? 'PERFORMANCE COLLAPSED TO 62%!' : 'A=95% • Q=98% → OEE=58%!'}
        </div>

        <h1 style={{ fontSize: 52, fontWeight: 900, margin: '28px 0 14px', lineHeight: 1.25 }}>
          {isReveal
            ? 'السبب: التوقفات الدقيقة والانحشارات اللي محدش بيسجلها!'
            : 'إتاحة 95% وجودة 98%... إزاي الـ OEE نزل لـ 58%؟'}
        </h1>

        <p style={{ fontSize: 32, color: muted, margin: 0, lineHeight: 1.5 }}>
          {isReveal
            ? 'انحشار 15 ثانية متكرر يسرق 2–3 ساعات من طاقة اليوم!'
            : 'معادلة OEE حاصل ضرب متتالٍ — عامل واحد يجر المصنع كله!'}
        </p>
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
        شرح OEE والخسائر الست الكبرى في الفيديو المرتبط 👇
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
