import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { CartoonCharacter } from '../../design/CartoonStudio';
import { PmpDossierSheet } from '../../design/PmpDossierSheet';
import { IBM_ARABIC, IBM_MONO, PMP_THEME } from '../../design/tokens';

export const Ch03DecisionMatrix: React.FC = () => {
  const frame = useCurrentFrame();
  const activeIdx = frame < 80 ? 0 : frame < 160 ? 1 : frame < 240 ? 2 : 3;

  const dotX = interpolate(frame, [0, 70, 95, 150, 175, 230, 255], [700, 700, 185, 185, 700, 700, 185], { extrapolateRight: 'clamp' });
  const dotY = interpolate(frame, [0, 70, 95, 150, 175, 230, 255], [65, 65, 65, 65, 245, 245, 245], { extrapolateRight: 'clamp' });

  return (
    <PmpDossierSheet
      title="رادار القرار: كيف تتحرك حسب مؤشري SPI وCPI؟"
      sectionTag="RADAR MATRIX // SPI × CPI"
      sheetLabel="PMP 4.3 // 03 / 05"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          {/* 2x2 Tactical Radar Grid */}
          <line x1={120} y1={218} x2={1120} y2={218} stroke="#0F172A" strokeWidth={3} />
          <line x1={620} y1={35} x2={620} y2={400} stroke="#0F172A" strokeWidth={3} />

          <text x={620} y={432} textAnchor="middle" fill={PMP_THEME.ink} fontSize={17} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            مؤشر الجدول (SPI) ← (يمين = أسرع من الخطة، يسار = متأخر)
          </text>
          <text x={72} y={218} textAnchor="middle" fill={PMP_THEME.ink} fontSize={16} fontWeight={800} fontFamily={IBM_ARABIC} transform="rotate(-90 72 218)">
            كفاءة التكلفة (CPI) ↑
          </text>

          {/* Q1 TOP-RIGHT: IDEAL (SPI>=1, CPI>=1) */}
          <g transform="translate(875, 125)" opacity={activeIdx === 0 ? 1 : 0.45}>
            <CartoonCharacter x={-165} y={14} scale={0.74} role="pm" mood="happy" facing="right" holding="clipboard" />
            <text x={55} y={-22} textAnchor="middle" fill={PMP_THEME.emeraldDeep} fontSize={19} fontWeight={900} fontFamily={IBM_ARABIC}>
              أداء مثالي (SPI ≥ 1 | CPI ≥ 1)
            </text>
            <text x={55} y={8} textAnchor="middle" fill={PMP_THEME.inkMuted} fontSize={15} fontFamily={IBM_ARABIC}>
              حافظ على الوتيرة وتأكد من الجودة
            </text>
          </g>

          {/* Q2 TOP-LEFT: BEHIND SCHEDULE + UNDER BUDGET (SPI<1, CPI>=1) */}
          <g transform="translate(365, 125)" opacity={activeIdx === 1 ? 1 : 0.45}>
            <CartoonCharacter x={-170} y={14} scale={0.74} role="worker" mood="focused" facing="right" holding="wrench" />
            <text x={50} y={-22} textAnchor="middle" fill="#0369A1" fontSize={19} fontWeight={900} fontFamily={IBM_ARABIC}>
              متأخر بوفر مالي (SPI &lt; 1 | CPI ≥ 1)
            </text>
            <text x={50} y={8} textAnchor="middle" fill={PMP_THEME.inkMuted} fontSize={15} fontFamily={IBM_ARABIC}>
              استخدم Crashing (موارد إضافية للحرج)
            </text>
          </g>

          {/* Q3 BOTTOM-RIGHT: AHEAD + OVER BUDGET (SPI>=1, CPI<1) */}
          <g transform="translate(875, 305)" opacity={activeIdx === 2 ? 1 : 0.45}>
            <CartoonCharacter x={-165} y={14} scale={0.74} role="dev" mood="worried" facing="right" holding="tablet" />
            <text x={55} y={-22} textAnchor="middle" fill="#B45309" fontSize={19} fontWeight={900} fontFamily={IBM_ARABIC}>
              سريع بتكلفة زائدة (SPI ≥ 1 | CPI &lt; 1)
            </text>
            <text x={55} y={8} textAnchor="middle" fill={PMP_THEME.inkMuted} fontSize={15} fontFamily={IBM_ARABIC}>
              أوقف الهدر وراجع عقود الموارد
            </text>
          </g>

          {/* Q4 BOTTOM-LEFT: DOUBLE DANGER (SPI<1, CPI<1) */}
          <g transform="translate(365, 305)" opacity={activeIdx === 3 ? 1 : 0.45}>
            <CartoonCharacter x={-170} y={14} scale={0.74} role="pm" mood="angry" facing="right" holding="megaphone" />
            <text x={50} y={-22} textAnchor="middle" fill="#DC2626" fontSize={19} fontWeight={900} fontFamily={IBM_ARABIC}>
              خطر مزدوج (SPI &lt; 1 | CPI &lt; 1)
            </text>
            <text x={50} y={8} textAnchor="middle" fill={PMP_THEME.inkMuted} fontSize={15} fontFamily={IBM_ARABIC}>
              تحليل جذري + Fast Tracking منضبط
            </text>
          </g>

          {/* Sweeping Radar Target Dot */}
          <circle cx={dotX} cy={dotY} r={14} fill="none" stroke={PMP_THEME.gold} strokeWidth={4} />
          <circle cx={dotX} cy={dotY} r={5} fill="#DC2626" />
        </svg>
      </div>
    </PmpDossierSheet>
  );
};
