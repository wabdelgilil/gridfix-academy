import React from 'react';
import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { EDITORIAL, IBM_ARABIC, IBM_MONO, SCADA } from '../../design/tokens';

export const ShortCmrp24: React.FC = () => {
  const frame = useCurrentFrame();
  const isWear = frame >= 380;
  const bg = isWear ? SCADA.bg : EDITORIAL.paper;
  const fg = isWear ? SCADA.text : EDITORIAL.ink;
  const muted = isWear ? SCADA.muted : EDITORIAL.inkMuted;
  const badgeColor = isWear ? SCADA.emerald : EDITORIAL.redline;

  const progress = Math.min(100, (frame / 761) * 100);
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
      <Audio src={staticFile('audio/cmrp-2-4-master/master_01.wav')} endAt={761} />
      {frame >= 380 && frame < 410 && <Audio src={staticFile('sfx/shutter.wav')} volume={0.18} />}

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
          CMRP 2.4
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
          {isWear ? 'β > 1 // WEAR-OUT (PM WORKS)' : 'β < 1 // INFANT MORTALITY'}
        </div>

        <h1 style={{ fontSize: 52, fontWeight: 900, margin: '28px 0 14px', lineHeight: 1.25 }}>
          {isWear
            ? 'هنا فقط ينجح الاستبدال المجدول قبل الجرف!'
            : 'هل الاستبدال الوقائي بالزمن يرفع الموثوقية دائماً؟'}
        </h1>

        <p style={{ fontSize: 32, color: muted, margin: 0, lineHeight: 1.5 }}>
          {isWear
            ? 'بطانات فرامل β = 3.8 وعمر مميز η = 5000 ساعة (63.2%)'
            : 'في وفيات الرضع (β = 0.65) الصيانة بالزمن تزيد الأعطال!'}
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
        شرح تحليل ويبول وMTBF/MTTR في الفيديو المرتبط 👇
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
