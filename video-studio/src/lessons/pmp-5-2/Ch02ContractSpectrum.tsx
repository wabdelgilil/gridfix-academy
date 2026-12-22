import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { CartoonCharacter } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME } from '../../design/tokens';

export const Ch02ContractSpectrum: React.FC = () => {
  const frame = useCurrentFrame();
  const sliderX = interpolate(frame, [20, 220], [210, 990], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <ExecutiveBoardFrame
      title="طيف مخاطر العقود: من يحمل عبء التكلفة الإضافية؟"
      statusLabel="CONTRACT RISK SPECTRUM"
      statusColor={PMP_THEME.goldBright}
      sheetLabel="PMP 5.2 // 02 / 03"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <line x1={60} y1={285} x2={1140} y2={285} stroke="#334155" strokeWidth={3} />

          {/* 1. LEFT: FFP (SELLER CARRIES HEAVY COST RISK BOULDER) */}
          <g transform="translate(220, 0)">
            <CartoonCharacter x={-60} y={220} scale={0.85} role="pm" mood="happy" facing="right" holding="clipboard" />
            <CartoonCharacter x={55} y={220} scale={0.85} role="worker" mood="worried" facing="left" />
            {/* Heavy Risk Boulder on Seller */}
            <circle cx={65} cy={125} r={28} fill="#EF4444" stroke="#7F1D1D" strokeWidth={2.5} />
            <text x={65} y={130} textAnchor="middle" fill="#FFF" fontSize={12} fontWeight={900} fontFamily={IBM_MONO}>
              RISK
            </text>
            <text x={0} y={62} textAnchor="middle" fill={PMP_THEME.emerald} fontSize={20} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              سعر ثابت (FFP)
            </text>
            <text x={0} y={86} textAnchor="middle" fill="#A7F3D0" fontSize={14} fontFamily={IBM_ARABIC}>
              الخطر على البائع ← المشتري آمن
            </text>
          </g>

          {/* 2. CENTER: T&M (SHARED RISK) */}
          <g transform="translate(600, 0)">
            <CartoonCharacter x={-50} y={220} scale={0.82} role="pm" mood="focused" facing="right" />
            <CartoonCharacter x={50} y={220} scale={0.82} role="dev" mood="focused" facing="left" />
            {/* Shared Beam */}
            <rect x={-58} y={135} width={116} height={18} rx={4} fill={PMP_THEME.gold} />
            <text x={0} y={62} textAnchor="middle" fill={PMP_THEME.gold} fontSize={20} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              الوقت والمواد (T&amp;M)
            </text>
            <text x={0} y={86} textAnchor="middle" fill="#FDE68A" fontSize={14} fontFamily={IBM_ARABIC}>
              الخطر مشترك بين الطرفين
            </text>
          </g>

          {/* 3. RIGHT: COST REIMBURSABLE (BUYER CARRIES HEAVY COST RISK BOULDER) */}
          <g transform="translate(980, 0)">
            <CartoonCharacter x={-55} y={220} scale={0.85} role="pm" mood="worried" facing="right" />
            <CartoonCharacter x={60} y={220} scale={0.85} role="sponsor" mood="happy" facing="left" holding="key" />
            <circle cx={-55} cy={125} r={28} fill="#EF4444" stroke="#7F1D1D" strokeWidth={2.5} />
            <text x={-55} y={130} textAnchor="middle" fill="#FFF" fontSize={12} fontWeight={900} fontFamily={IBM_MONO}>
              RISK
            </text>
            <text x={0} y={62} textAnchor="middle" fill="#EF4444" fontSize={20} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              التكلفة + أتعاب (Cost+)
            </text>
            <text x={0} y={86} textAnchor="middle" fill="#FCA5A5" fontSize={14} fontFamily={IBM_ARABIC}>
              الخطر على المشتري ← البائع آمن
            </text>
          </g>

          {/* Risk Gradient Spectrum Bar */}
          <defs>
            <linearGradient id="cRiskGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={PMP_THEME.emerald} />
              <stop offset="50%" stopColor={PMP_THEME.gold} />
              <stop offset="100%" stopColor="#EF4444" />
            </linearGradient>
          </defs>
          <rect x={160} y={335} width={880} height={14} rx={7} fill="url(#cRiskGrad2)" />
          <circle cx={sliderX} cy={342} r={15} fill="#FFFFFF" stroke={PMP_THEME.gold} strokeWidth={4} />
          <text x={160} y={378} textAnchor="start" fill={PMP_THEME.emerald} fontSize={14} fontWeight={800} fontFamily={IBM_MONO}>
            BUYER RISK: LOW
          </text>
          <text x={1040} y={378} textAnchor="end" fill="#EF4444" fontSize={14} fontWeight={800} fontFamily={IBM_MONO}>
            BUYER RISK: HIGH
          </text>

          <text x={600} y={432} textAnchor="middle" fill={PMP_THEME.warRoomText} fontSize={18} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            كلما زاد غموض النطاق، انتقلنا من السعر الثابت (FFP) نحو العقود المرنة (T&amp;M / Cost+)!
          </text>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
