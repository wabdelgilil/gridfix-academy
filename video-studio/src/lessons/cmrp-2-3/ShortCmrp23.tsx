import React from 'react';
import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { EDITORIAL, IBM_ARABIC, IBM_MONO, SCADA } from '../../design/tokens';

export const ShortCmrp23: React.FC = () => {
  const frame = useCurrentFrame();
  const isFft = frame >= 599;
  const bg = isFft ? SCADA.bg : EDITORIAL.paper;
  const fg = isFft ? SCADA.text : EDITORIAL.ink;
  const muted = isFft ? SCADA.muted : EDITORIAL.inkMuted;
  const badgeColor = isFft ? SCADA.emerald : EDITORIAL.redline;

  const progress = Math.min(100, (frame / 869) * 100);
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
      <Audio src={staticFile('audio/cmrp-2-3-master/master_01.wav')} startFrom={2731} endAt={3600} />
      {frame >= 599 && frame < 629 && <Audio src={staticFile('sfx/shutter.wav')} volume={0.18} />}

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
          CMRP 2.3
        </span>
        <span style={{ fontSize: 24, fontWeight: 700, color: muted }}>أكاديمية GridFix</span>
      </div>

      <div style={{ textAlign: 'center' }}>
        <div
          style={{
            display: 'inline-block',
            fontFamily: IBM_MONO,
            fontSize: 26,
            fontWeight: 900,
            padding: '10px 26px',
            borderRadius: 8,
            backgroundColor: badgeColor,
            color: '#FFFFFF',
            transform: `scale(${pulse})`,
          }}
        >
          {isFft ? 'SOLUTION // FAILURE-FINDING TASK' : 'HIDDEN FAILURE // 99% DORMANT'}
        </div>

        <h1 style={{ fontSize: 52, fontWeight: 900, margin: '28px 0 14px', lineHeight: 1.25 }}>
          {isFft
            ? 'الحل الإلزامي: مهمة اكتشاف العطل الدورية (FFT)'
            : 'مولد الطوارئ ساكن 99% من وقته... إمتى تكتشف عطله؟'}
        </h1>

        <p style={{ fontSize: 32, color: muted, margin: 0, lineHeight: 1.5 }}>
          {isFft
            ? 'اختبار تجريبي مجدول يضمن أنه حي وجاهز عند انقطاع الكهرباء!'
            : 'ترك أنظمة الحماية حتى العطل = كارثة مزدوجة لحظة الطوارئ!'}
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
        شرح RCM والأسئلة السبعة في الفيديو المرتبط 👇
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
