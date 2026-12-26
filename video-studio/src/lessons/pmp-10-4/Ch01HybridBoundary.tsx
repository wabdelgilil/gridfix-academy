import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch01HybridBoundary: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - 8, fps, config: SPRING_CRISP });

  return (
    <ExecutiveBoardFrame title="النهج الهجين (Hybrid): وفر 24,000$ بتقسيم الثابت والمتغير" statusLabel="HYBRID DESIGN" statusColor={PMP_THEME.gold} sheetLabel="PMP 10.4 // 01 / 03">
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <line x1={40} y1={365} x2={1160} y2={365} stroke="#334155" strokeWidth={4} />
          <g opacity={enter}>
            <CartoonCharacter x={190} y={298} scale={0.94} role="sponsor" mood="focused" facing="right" holding="key" />
            <CartoonSpeechBubble x={190} y={132} w={230} text="4 حزم امتثال وميزانية: تنبؤي CPM!" color="#1E3A8A" bg="#DBEAFE" />

            <rect x={410} y={100} width={380} height={190} rx={14} fill="#0F172A" stroke={PMP_THEME.emerald} strokeWidth={2.5} />
            <text x={600} y={142} textAnchor="middle" fill={PMP_THEME.gold} fontSize={17} fontWeight={900} fontFamily={IBM_MONO}>HYBRID SAVINGS: $24,000</text>
            <text x={600} y={182} textAnchor="middle" fill="#FFFFFF" fontSize={15} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>6 تغييرات في السبرنت: 18k$ (بدل 42k$)</text>
            <text x={600} y={222} textAnchor="middle" fill="#A7F3D0" fontSize={15} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>بوابات ربع سنوية + سبرنتات تطوير</text>

            <CartoonCharacter x={1010} y={298} scale={0.96} role="dev" mood="happy" facing="left" holding="tablet" />
            <CartoonSpeechBubble x={1010} y={132} w={225} text="6 حزم واجهة: سبرنتات Scrum!" color="#065F46" bg="#D1FAE5" />
          </g>
          <text x={600} y={425} textAnchor="middle" fill="#E2E8F0" fontSize={18} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            الهجين تصميم مقصود: الميزانية والعقود تنبؤية، والواجهة المتغيرة رشيقة
          </text>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
