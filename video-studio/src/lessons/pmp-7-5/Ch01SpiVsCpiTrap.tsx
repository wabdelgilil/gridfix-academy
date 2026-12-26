import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch01SpiVsCpiTrap: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame: frame - 8, fps, config: SPRING_CRISP });
  const spiFill = interpolate(enter, [0, 1], [0, 194]);
  const cpiFill = interpolate(enter, [0, 1], [0, 180]);

  return (
    <ExecutiveBoardFrame
      title="فخ EVM في الرقابة: SPI تحسّن لـ 0.97 لكن CPI ما زال ينزف!"
      statusLabel="EVM CONTROL TRAP"
      statusColor={PMP_THEME.crimson}
      sheetLabel="PMP 7.5 // 01 / 03"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <line x1={40} y1={365} x2={1160} y2={365} stroke="#334155" strokeWidth={4} />

          {/* Dual Gauges */}
          <g opacity={enter}>
            <text x={320} y={85} textAnchor="middle" fill="#A7F3D0" fontSize={18} fontWeight={900} fontFamily={IBM_MONO}>
              SPI: 0.85 → 0.97 (TIME OK)
            </text>
            <rect x={220} y={108} width={200} height={26} rx={8} fill="#1E293B" />
            <rect x={220} y={108} width={spiFill} height={26} rx={8} fill={PMP_THEME.emerald} />

            <text x={320} y={180} textAnchor="middle" fill="#FCA5A5" fontSize={18} fontWeight={900} fontFamily={IBM_MONO}>
              CPI: 0.88 → 0.90 (BLEEDING!)
            </text>
            <rect x={220} y={203} width={200} height={26} rx={8} fill="#1E293B" />
            <rect x={220} y={203} width={cpiFill} height={26} rx={8} fill="#DC2626" />
          </g>

          {/* Forecast Impact Box */}
          <g opacity={enter}>
            <rect x={630} y={95} width={450} height={155} rx={14} fill="#0F172A" stroke={PMP_THEME.gold} strokeWidth={2.5} />
            <text x={855} y={135} textAnchor="middle" fill={PMP_THEME.gold} fontSize={17} fontWeight={900} fontFamily={IBM_MONO}>
              BAC = $200,000 | EAC = $222,222
            </text>
            <text x={855} y={172} textAnchor="middle" fill="#FCA5A5" fontSize={18} fontWeight={900} fontFamily={IBM_MONO}>
              VAC = -$22,222 (DEFICIT!)
            </text>
            <text x={855} y={214} textAnchor="middle" fill="#E2E8F0" fontSize={15} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              لا تعلن السيطرة! افتح إجراء تكلفة منفصل للموردين
            </text>
          </g>

          <CartoonCharacter x={140} y={298} scale={0.94} role="pm" mood="focused" facing="right" holding="tablet" />
          <CartoonCharacter x={545} y={298} scale={0.94} role="sponsor" mood="worried" facing="left" holding="clipboard" />
          <CartoonSpeechBubble x={545} y={205} w={215} text="لا زلنا فوق الميزانية بـ 22k$!" color="#991B1B" bg="#FEE2E2" />

          <text x={600} y={425} textAnchor="middle" fill="#E2E8F0" fontSize={18} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            تحسن مؤشر الجدول (SPI) لا يكفي؛ راقب SPI و CPI معاً قبل إعلان استقرار المشروع
          </text>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
