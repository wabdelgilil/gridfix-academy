import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter } from '../../design/CartoonStudio';
import { PmpDossierSheet } from '../../design/PmpDossierSheet';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch01MakeOrBuy: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const leftEnter = spring({ frame: frame - 8, fps, config: SPRING_CRISP });
  const rightEnter = spring({ frame: frame - 26, fps, config: SPRING_CRISP });
  const gearSpin = (frame * 3) % 360;
  const truckX = interpolate(frame, [30, 140], [1080, 775], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <PmpDossierSheet
      title="قرار المشتريات الاستراتيجي: اصنع داخلياً أم اشترِ من مورد؟"
      sectionTag="MAKE-OR-BUY ANALYSIS"
      sheetLabel="PMP 5.2 // 01 / 03"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <line x1={40} y1={375} x2={1160} y2={375} stroke="#CBD5E1" strokeWidth={3} />

          {/* ================= LEFT: MAKE IN-HOUSE (OUR OWN FACTORY BUILDING IT) ================= */}
          <g opacity={leftEnter}>
            {/* Factory Roof & Gears */}
            <polygon points="105,215 165,165 165,215 225,165 225,215 285,165 285,215 345,215 345,375 105,375" fill="#ECFDF5" stroke={PMP_THEME.emeraldDeep} strokeWidth={3} />
            <g transform={`translate(185, 275) rotate(${gearSpin})`}>
              <circle cx={0} cy={0} r={24} fill="none" stroke={PMP_THEME.emeraldDeep} strokeWidth={7} strokeDasharray="10,6" />
            </g>
            {/* Lock protecting Intellectual Property */}
            <rect x={260} y={248} width={36} height={30} rx={4} fill={PMP_THEME.gold} stroke="#78350F" strokeWidth={2} />
            <text x={278} y={269} textAnchor="middle" fill="#78350F" fontSize={11} fontWeight={900} fontFamily={IBM_MONO}>
              IP
            </text>

            <CartoonCharacter x={445} y={308} scale={0.95} role="dev" mood="happy" facing="left" holding="tablet" />

            <text x={290} y={422} textAnchor="middle" fill={PMP_THEME.emeraldDeep} fontSize={19} fontWeight={800} fontFamily={IBM_ARABIC}>
              اصنع داخلياً (Make): تحكم كامل وحماية السر التجاري
            </text>
          </g>

          <line x1={595} y1={45} x2={595} y2={375} stroke="#CBD5E1" strokeWidth={2} strokeDasharray="8,6" />

          {/* ================= RIGHT: BUY FROM VENDOR (CONTRACT + DELIVERY TRUCK) ================= */}
          <g opacity={rightEnter}>
            {/* PM signing Vendor Contract */}
            <CartoonCharacter x={695} y={308} scale={0.95} role="pm" mood="happy" facing="right" holding="clipboard" />

            {/* Moving Vendor Delivery Truck bringing ready product */}
            <g transform={`translate(${truckX}, 315)`}>
              <rect x={-75} y={-52} width={115} height={64} rx={6} fill={PMP_THEME.gold} stroke="#78350F" strokeWidth={2.5} />
              <text x={-18} y={-16} textAnchor="middle" fill="#78350F" fontSize={14} fontWeight={900} fontFamily={IBM_MONO}>
                VENDOR
              </text>
              <path d="M 40 -32 H 75 L 88 12 H 40 Z" fill="#D97706" stroke="#78350F" strokeWidth={2} />
              <circle cx={-45} cy={18} r={12} fill="#0F172A" stroke="#CBD5E1" strokeWidth={2} />
              <circle cx={55} cy={18} r={12} fill="#0F172A" stroke="#CBD5E1" strokeWidth={2} />
            </g>

            <text x={895} y={422} textAnchor="middle" fill="#B45309" fontSize={19} fontWeight={800} fontFamily={IBM_ARABIC}>
              اشترِ من مورد (Buy): سرعة التوريد وتحويل المخاطر بعقد
            </text>
          </g>
        </svg>
      </div>
    </PmpDossierSheet>
  );
};
