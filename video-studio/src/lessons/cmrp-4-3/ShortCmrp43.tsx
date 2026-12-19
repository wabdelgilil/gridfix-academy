import React from 'react';
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from 'remotion';
import { EDITORIAL, IBM_ARABIC, IBM_MONO, SCADA } from '../../design/tokens';

const CH01_FRAMES = 542;
const REVEAL_FRAME = Math.round(CH01_FRAMES * 0.5);

export const ShortCmrp43: React.FC = () => {
  const frame = useCurrentFrame();
  const isReveal = frame >= REVEAL_FRAME;
  const bg = isReveal ? SCADA.bg : EDITORIAL.paper;
  const fg = isReveal ? SCADA.text : EDITORIAL.ink;
  const muted = isReveal ? SCADA.muted : EDITORIAL.inkMuted;
  const badgeColor = isReveal ? SCADA.emerald : EDITORIAL.redline;

  const progress = Math.min(100, (frame / CH01_FRAMES) * 100);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: bg,
        fontFamily: IBM_ARABIC,
        direction: 'rtl',
        padding: '76px 56px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxSizing: 'border-box',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span
          style={{
            backgroundColor: badgeColor,
            color: '#FFFFFF',
            fontFamily: IBM_MONO,
            fontSize: 22,
            fontWeight: 800,
            padding: '10px 20px',
            borderRadius: 10,
          }}
        >
          CMRP 4.3 // JOB PACKAGE
        </span>
        <span style={{ fontFamily: IBM_MONO, fontSize: 22, fontWeight: 700, color: muted }}>
          GRIDFIX ACADEMY
        </span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
        <div style={{ fontSize: 32, fontWeight: 800, color: badgeColor }}>
          {isReveal ? 'حزمة العمل RTS ترفعه فوق 55%!' : 'إنتاجية الفني (Wrench Time)'}
        </div>

        <h1 style={{ margin: 0, fontSize: 60, lineHeight: 1.2, fontWeight: 900, color: fg }}>
          {isReveal ? '6 عناصر إلزامية قبل نزول الفريق!' : '30% فقط عمل مباشر… و70% ضائع!'}
        </h1>

        <div
          style={{
            padding: 32,
            borderRadius: 20,
            backgroundColor: isReveal ? SCADA.panel : '#FFFFFF',
            border: `2px solid ${badgeColor}`,
            fontSize: 31,
            lineHeight: 1.6,
            color: fg,
            fontWeight: 700,
          }}
        >
          {isReveal
            ? 'SOP + تصاريح LOTO + قطع مجمعة Kitting + أدوات خاصة + ساعات الحرف + رسومات هندسية. لا جدولة بدون 100% جاهزية!'
            : 'بدون تخطيط مسبق يضيع يوم الفني في البحث عن الأدوات وانتظار القطع والتصاريح.'}
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ fontSize: 26, fontWeight: 800, color: muted, textAlign: 'center' }}>
          الدرس الكامل وباني حزمة العمل على gridfix.net
        </div>
        <div style={{ height: 10, borderRadius: 99, backgroundColor: isReveal ? '#1E293B' : '#E2E8F0', overflow: 'hidden' }}>
          <div style={{ width: `${progress}%`, height: '100%', backgroundColor: badgeColor }} />
        </div>
      </div>

      <Audio src={staticFile('audio/cmrp-4-3-master/master_01.wav')} endAt={CH01_FRAMES} />
      {frame >= REVEAL_FRAME && frame < REVEAL_FRAME + 30 && <Audio src={staticFile('sfx/shutter.wav')} volume={0.18} />}
    </AbsoluteFill>
  );
};
