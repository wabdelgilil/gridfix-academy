import React from 'react';
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from 'remotion';
import { EDITORIAL, IBM_ARABIC, IBM_MONO, SCADA } from '../../design/tokens';

export const ShortCmrp53: React.FC = () => {
  const frame = useCurrentFrame();
  const isReveal = frame >= 450;
  const bg = isReveal ? SCADA.bg : EDITORIAL.paper;
  const fg = isReveal ? SCADA.text : EDITORIAL.ink;
  const muted = isReveal ? SCADA.muted : EDITORIAL.inkMuted;
  const badgeColor = isReveal ? SCADA.emerald : EDITORIAL.redline;
  const progress = Math.min(100, (frame / 900) * 100);

  return (
    <AbsoluteFill style={{ backgroundColor: bg, fontFamily: IBM_ARABIC, direction: 'rtl', padding: '76px 56px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', boxSizing: 'border-box' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ backgroundColor: badgeColor, color: '#FFFFFF', fontFamily: IBM_MONO, fontSize: 22, fontWeight: 800, padding: '10px 20px', borderRadius: 10 }}>CMRP 5.3 // CHANGE</span>
        <span style={{ fontFamily: IBM_MONO, fontSize: 22, fontWeight: 700, color: muted }}>GRIDFIX ACADEMY</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
        <div style={{ fontSize: 32, fontWeight: 800, color: badgeColor }}>{isReveal ? 'نموذج كوتر (8 خطوات) + ADKAR' : 'لماذا تفشل مشاريع CMMS؟'}</div>
        <h1 style={{ margin: 0, fontSize: 58, lineHeight: 1.2, fontWeight: 900, color: fg }}>{isReveal ? 'ابدأ بالإلحاح ثم مكاسب 60–90 يوماً!' : 'القرارات الفوقية لا تبني الموثوقية!'}</h1>
        <div style={{ padding: 32, borderRadius: 20, backgroundColor: isReveal ? SCADA.panel : '#FFFFFF', border: `2px solid ${badgeColor}`, fontSize: 30, lineHeight: 1.6, color: fg, fontWeight: 700 }}>
          {isReveal
            ? 'كوتر يقود المؤسسة بخلق الإلحاح والمكاسب السريعة، وADKAR يعالج مقاومة كل موظف بالمعرفة والقدرة دون إحراج.'
            : 'معظم مشاريع الاعتمادية تفشل بسبب مقاومة التغيير الثقافي وتضارب المؤشرات بين الإنتاج والصيانة.'}
        </div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ fontSize: 26, fontWeight: 800, color: muted, textAlign: 'center' }}>الدرس الكامل ومسار إدارة التغيير على gridfix.net</div>
        <div style={{ height: 10, borderRadius: 99, backgroundColor: isReveal ? '#1E293B' : '#E2E8F0', overflow: 'hidden' }}>
          <div style={{ width: `${progress}%`, height: '100%', backgroundColor: badgeColor }} />
        </div>
      </div>
      {frame >= 450 && frame < 480 && <Audio src={staticFile('sfx/shutter.wav')} volume={0.18} />}
    </AbsoluteFill>
  );
};
