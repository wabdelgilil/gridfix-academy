import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch01BurnupExposesCreep: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - 10, fps, config: SPRING_CRISP });

  return (
    <ExecutiveBoardFrame title="مخطط التراكم (Burnup): كيف يكشف زحف +20 نقطة لم يظهر في Burndown؟" statusLabel="BURNUP VS BURNDOWN" statusColor={PMP_THEME.gold} sheetLabel="PMP 10.5 // 01 / 03">
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <line x1={380} y1={345} x2={1060} y2={345} stroke="#475569" strokeWidth={3} />
          <line x1={380} y1={85} x2={380} y2={345} stroke="#475569" strokeWidth={3} />

          {/* Scope Line jumping from 100 to 120 at Day 5 */}
          <polyline points="420,165 700,165 700,115 1020,115" fill="none" stroke="#EF4444" strokeWidth={5} opacity={p} />
          <text x={860} y={102} textAnchor="middle" fill="#FCA5A5" fontSize={15} fontWeight={900} fontFamily={IBM_MONO}>SCOPE: 100 → 120 (+20 CREEP!)</text>

          {/* Completed Line climbing 0 -> 50 */}
          <polyline points="420,345 700,245 1020,195" fill="none" stroke={PMP_THEME.emerald} strokeWidth={5} opacity={p} />
          <text x={870} y={232} textAnchor="middle" fill="#A7F3D0" fontSize={15} fontWeight={900} fontFamily={IBM_MONO}>DONE: 50 PTS (70 LEFT)</text>

          <CartoonCharacter x={180} y={278} scale={0.96} role="pm" mood="focused" facing="right" holding="tablet" />
          <CartoonSpeechBubble x={190} y={115} w={230} text="Burnup كشف الـ 20 نقطة الزائدة!" color="#991B1B" bg="#FEE2E2" />

          <text x={600} y={415} textAnchor="middle" fill="#E2E8F0" fontSize={18} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            اقرأ Burndown و Burnup معاً: ارتفاع خط النطاق يفضح زحف النطاق فوراً
          </text>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
