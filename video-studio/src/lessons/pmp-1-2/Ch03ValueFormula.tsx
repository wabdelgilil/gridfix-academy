import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter } from '../../design/CartoonStudio';
import { PmpDossierSheet } from '../../design/PmpDossierSheet';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch03ValueFormula: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame: frame - 8, fps, config: SPRING_CRISP });
  const flowDash = -(frame * 2.5) % 24;
  const tankFill = interpolate(frame, [25, 160], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <PmpDossierSheet
      title="معادلة صافي القيمة: الفوائد − (التكلفة + المخاطر)"
      sectionTag="NET VALUE FORMULA"
      sheetLabel="PMP 1.2 // 03 / 06"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }} opacity={enter}>
          {/* 1. TOP INFLOW PIPE: GROSS BENEFITS ($1,000,000) */}
          <rect x={140} y={70} width={280} height={74} rx={8} fill={PMP_THEME.emeraldDeep} stroke={PMP_THEME.gold} strokeWidth={3} />
          <text x={280} y={102} textAnchor="middle" fill="#FFFFFF" fontSize={19} fontWeight={800} fontFamily={IBM_ARABIC}>
            إجمالي الفوائد (Gross)
          </text>
          <text x={280} y={128} textAnchor="middle" fill="#A7F3D0" fontSize={20} fontWeight={900} fontFamily={IBM_MONO}>
            +$1,000,000
          </text>
          <path d="M 420 107 H 560 V 150" fill="none" stroke={PMP_THEME.emerald} strokeWidth={12} strokeLinejoin="round" />
          <path d="M 420 107 H 560 V 150" fill="none" stroke="#A7F3D0" strokeWidth={4} strokeDasharray="8,5" strokeDashoffset={flowDash} />

          {/* 2. CENTRAL PROCESSING TANK */}
          <rect x={470} y={150} width={240} height={180} rx={12} fill="#F8FAFC" stroke="#0F172A" strokeWidth={3.5} />
          <rect x={476} y={324 - 110 * tankFill} width={228} height={110 * tankFill} rx={6} fill="#ECFDF5" />
          <text x={590} y={225} textAnchor="middle" fill={PMP_THEME.emeraldDeep} fontSize={18} fontWeight={800} fontFamily={IBM_ARABIC}>
            تصفية القيمة الصافية
          </text>
          <text x={590} y={260} textAnchor="middle" fill={PMP_THEME.emeraldDeep} fontSize={28} fontWeight={900} fontFamily={IBM_MONO}>
            +$550,000
          </text>

          {/* 3. SIDE DRAIN VALVES: COST (-$350k) & RISK (-$100k) */}
          <path d="M 470 210 H 335" fill="none" stroke="#D97706" strokeWidth={10} />
          <rect x={140} y={176} width={195} height={64} rx={8} fill="#FEF3C7" stroke="#D97706" strokeWidth={2.5} />
          <text x={237} y={204} textAnchor="middle" fill="#92400E" fontSize={16} fontWeight={800} fontFamily={IBM_ARABIC}>
            − التكلفة: $350k
          </text>
          <text x={237} y={226} textAnchor="middle" fill="#B45309" fontSize={12} fontFamily={IBM_MONO}>
            CAPEX &amp; OPEX
          </text>

          <path d="M 470 290 H 335" fill="none" stroke="#DC2626" strokeWidth={10} />
          <rect x={140} y={256} width={195} height={64} rx={8} fill="#FEF2F2" stroke="#DC2626" strokeWidth={2.5} />
          <text x={237} y={284} textAnchor="middle" fill="#991B1B" fontSize={16} fontWeight={800} fontFamily={IBM_ARABIC}>
            − المخاطر: $100k
          </text>
          <text x={237} y={306} textAnchor="middle" fill="#DC2626" fontSize={12} fontFamily={IBM_MONO}>
            RISK EXPOSURE
          </text>

          {/* 4. RIGHT OUTFLOW TO NET VALUE & HAPPY SPONSOR */}
          <path d="M 710 245 H 825" fill="none" stroke={PMP_THEME.gold} strokeWidth={14} />
          <path d="M 710 245 H 825" fill="none" stroke="#FEF08A" strokeWidth={4} strokeDasharray="8,5" strokeDashoffset={flowDash} />

          <rect x={825} y={175} width={220} height={135} rx={10} fill="#FEF3C7" stroke={PMP_THEME.gold} strokeWidth={3.5} />
          <text x={935} y={222} textAnchor="middle" fill="#92400E" fontSize={20} fontWeight={900} fontFamily={IBM_ARABIC}>
            القيمة الصافية (Net)
          </text>
          <text x={935} y={268} textAnchor="middle" fill={PMP_THEME.emeraldDeep} fontSize={32} fontWeight={900} fontFamily={IBM_MONO}>
            +$550,000
          </text>

          <CartoonCharacter x={1115} y={280} scale={0.95} role="pm" mood="happy" facing="left" holding="clipboard" />

          <text x={600} y={422} textAnchor="middle" fill={PMP_THEME.ink} fontSize={19} fontWeight={800} fontFamily={IBM_ARABIC}>
            القيمة الحقيقية هي الأثر الصافي بعد خصم التكاليف والمخاطر — وليس الرقم الإجمالي!
          </text>
        </svg>
      </div>
    </PmpDossierSheet>
  );
};
