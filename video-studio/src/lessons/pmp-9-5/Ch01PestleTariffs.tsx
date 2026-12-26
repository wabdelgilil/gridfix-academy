import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch01PestleTariffs: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - 8, fps, config: SPRING_CRISP });

  return (
    <ExecutiveBoardFrame title="البيئة الخارجية (PESTLE & ESG): جمارك +8% وقرار المورد المحلي" statusLabel="EXTERNAL ENVIRONMENT" statusColor={PMP_THEME.gold} sheetLabel="PMP 9.5 // 01 / 03">
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <line x1={40} y1={365} x2={1160} y2={365} stroke="#334155" strokeWidth={4} />
          <g opacity={enter}>
            <CartoonCharacter x={180} y={298} scale={0.94} role="pm" mood="focused" facing="right" holding="tablet" />
            <CartoonSpeechBubble x={180} y={132} w={235} text="الجمارك +8% (+40k$) ونقص عمالة (+6k$)!" color="#991B1B" bg="#FEE2E2" />

            <rect x={375} y={100} width={450} height={190} rx={14} fill="#0F172A" stroke={PMP_THEME.emerald} strokeWidth={2.5} />
            <text x={600} y={142} textAnchor="middle" fill={PMP_THEME.gold} fontSize={17} fontWeight={900} fontFamily={IBM_MONO}>PESTLE + ESG SOURCING</text>
            <text x={600} y={182} textAnchor="middle" fill="#FCA5A5" fontSize={15} fontWeight={800} fontFamily={IBM_MONO}>FOREIGN: 120t CO2 | LOCAL: 90t CO2</text>
            <text x={600} y={222} textAnchor="middle" fill="#A7F3D0" fontSize={16} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              اختيار المورد المحلي (+5k$) يوفّر 30 طن كربون!
            </text>

            <CartoonCharacter x={1020} y={298} scale={0.96} role="sponsor" mood="happy" facing="left" holding="key" />
            <CartoonSpeechBubble x={1020} y={132} w={225} text="قيمة دورة الحياة + ESG!" color="#065F46" bg="#D1FAE5" />
          </g>
          <text x={600} y={425} textAnchor="middle" fill="#E2E8F0" fontSize={18} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            حوّل كل عامل خارجي في PESTLE إلى أثر رقمي (تكلفة/مدة) وسجّله كخطر بمالك ومحفز
          </text>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
