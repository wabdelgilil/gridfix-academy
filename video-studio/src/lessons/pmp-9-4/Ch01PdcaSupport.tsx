import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch01PdcaSupport: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const b1 = spring({ frame: frame - 8, fps, config: SPRING_CRISP });
  const b2 = spring({ frame: frame - 42, fps, config: SPRING_CRISP });
  const h1 = interpolate(b1, [0, 1], [0, 202]);
  const h2 = interpolate(b2, [0, 1], [0, 159]);

  return (
    <ExecutiveBoardFrame title="التحسين المستمر (PDCA): خفض زمن الرد 21.3% بتجربة عملية" statusLabel="CONTINUOUS IMPROVEMENT" statusColor={PMP_THEME.emerald} sheetLabel="PMP 9.4 // 01 / 03">
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <line x1={380} y1={345} x2={920} y2={345} stroke="#475569" strokeWidth={3} />
          <line x1={380} y1={95} x2={380} y2={345} stroke="#475569" strokeWidth={3} />
          <rect x={460} y={345 - h1} width={125} height={h1} rx={8} fill="#DC2626" />
          <text x={522} y={334 - h1} textAnchor="middle" fill="#FCA5A5" fontSize={20} fontWeight={900} fontFamily={IBM_MONO} opacity={b1}>10.1 hrs</text>
          <text x={522} y={376} textAnchor="middle" fill="#CBD5E1" fontSize={14} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>قبل التجربة (متوسط أسبوعين)</text>

          <rect x={710} y={345 - h2} width={125} height={h2} rx={8} fill={PMP_THEME.emerald} />
          <text x={772} y={334 - h2} textAnchor="middle" fill="#A7F3D0" fontSize={20} fontWeight={900} fontFamily={IBM_MONO} opacity={b2}>7.95 hrs (-21.3%)</text>
          <text x={772} y={376} textAnchor="middle" fill="#CBD5E1" fontSize={14} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>بعد التوزيع وتثبيت SOP</text>

          <CartoonCharacter x={180} y={278} scale={0.94} role="dev" mood="focused" facing="right" holding="tablet" />
          <CartoonCharacter x={1020} y={278} scale={0.96} role="pm" mood="happy" facing="left" holding="clipboard" />
          <CartoonSpeechBubble x={1010} y={118} w={230} text="ثبّت التحسين في دليل التشغيل!" color="#065F46" bg="#D1FAE5" />
          <text x={600} y={425} textAnchor="middle" fill={PMP_THEME.gold} fontSize={18} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            التحسين الذي لا يُقاس بالبيانات ولا يُدمج في المعيار سيزول مع أول ضغط عمل!
          </text>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
