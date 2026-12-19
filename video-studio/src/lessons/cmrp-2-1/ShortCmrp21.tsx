import React from 'react';
import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { MachinedPump3D } from '../../design/MachinedPump3D';
import { EDITORIAL, IBM_ARABIC, IBM_MONO, SCADA } from '../../design/tokens';

export const ShortCmrp21: React.FC = () => {
  const frame = useCurrentFrame();
  const isRedundant = frame >= 450;
  const bg = isRedundant ? SCADA.bg : EDITORIAL.paper;
  const fg = isRedundant ? SCADA.text : EDITORIAL.ink;
  const muted = isRedundant ? SCADA.muted : EDITORIAL.inkMuted;
  const badgeColor = isRedundant ? SCADA.emerald : EDITORIAL.redline;

  const progress = Math.min(100, (frame / 981) * 100);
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
      <Audio src={staticFile('audio/cmrp-2-1-master/master_01.wav')} endAt={981} />
      {frame >= 450 && frame < 480 && <Audio src={staticFile('sfx/shutter.wav')} volume={0.18} />}

      {/* Top Header */}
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
          CMRP 2.1
        </span>
        <span style={{ fontSize: 24, fontWeight: 700, color: muted }}>أكاديمية GridFix</span>
      </div>

      {/* Main Hook */}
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
          {isRedundant ? 'TIER B // 1+1 STANDBY' : 'TIER A // SINGLE POINT OF FAILURE'}
        </div>

        <h1 style={{ fontSize: 54, fontWeight: 900, margin: '28px 0 14px', lineHeight: 1.25 }}>
          {isRedundant
            ? 'نفس المضخة نزلت للفئة B بمجرد إضافة بديل!'
            : 'هل حرجية المعدة صفة للحديد أم للوظيفة؟'}
        </h1>

        <p style={{ fontSize: 32, color: muted, margin: 0, lineHeight: 1.5 }}>
          {isRedundant
            ? 'الحرجية صفة الوظيفة وسياق التشغيل — مش صفة المعدن!'
            : 'مضخة البسترة لوحدها = كارثة توقف مصنع كامل!'}
        </p>
      </div>

      {/* Center Pump Hardware */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: 36, alignItems: 'center' }}>
        <MachinedPump3D
          impellerDeg={frame * 5}
          flowOffset={frame * 2.5}
          mode={isRedundant ? 'healthy' : 'fault'}
          width={280}
          height={250}
          sensorLabel="P-101A"
        />
        {isRedundant && (
          <MachinedPump3D
            impellerDeg={0}
            flowOffset={0}
            mode="healthy"
            width={280}
            height={250}
            sensorLabel="P-101B"
          />
        )}
      </div>

      {/* Bottom CTA */}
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
        شرح مصفوفة الحرجية وباريتو في الفيديو المرتبط 👇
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
