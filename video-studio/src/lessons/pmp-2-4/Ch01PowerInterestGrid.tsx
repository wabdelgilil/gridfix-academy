import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { CartoonCharacter } from '../../design/CartoonStudio';
import { PmpDossierSheet } from '../../design/PmpDossierSheet';
import { IBM_ARABIC, IBM_MONO, PMP_THEME } from '../../design/tokens';

export const Ch01PowerInterestGrid: React.FC = () => {
  const frame = useCurrentFrame();
  const active = Math.min(3, Math.floor(interpolate(frame, [0, 500], [0, 4], { extrapolateRight: 'clamp' })));

  return (
    <PmpDossierSheet
      title="مصفوفة أصحاب المصلحة (Power / Interest Grid)"
      sectionTag="STAKEHOLDER ALIGNMENT"
      sheetLabel="PMP 2.4 // 02 / 05"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <line x1={130} y1={405} x2={1120} y2={405} stroke="#0F172A" strokeWidth={3.5} />
          <line x1={130} y1={30} x2={130} y2={405} stroke="#0F172A" strokeWidth={3.5} />
          <line x1={625} y1={30} x2={625} y2={405} stroke="#CBD5E1" strokeWidth={2} strokeDasharray="6,6" />
          <line x1={130} y1={218} x2={1120} y2={218} stroke="#CBD5E1" strokeWidth={2} strokeDasharray="6,6" />

          <text x={625} y={445} textAnchor="middle" fill={PMP_THEME.ink} fontSize={18} fontWeight={800} fontFamily={IBM_ARABIC}>
            الاهتمام بالمشروع (Interest) →
          </text>
          <text x={78} y={218} textAnchor="middle" fill={PMP_THEME.ink} fontSize={18} fontWeight={800} fontFamily={IBM_ARABIC} transform="rotate(-90 78 218)">
            السلطة والنفوذ (Power) →
          </text>

          {/* 1. TOP-RIGHT: MANAGE CLOSELY */}
          <g transform="translate(872, 122)" opacity={active === 0 ? 1 : 0.48}>
            <rect x={-215} y={-82} width={430} height={164} rx={10} fill="#ECFDF5" stroke={PMP_THEME.emeraldDeep} strokeWidth={active === 0 ? 4 : 2} />
            <CartoonCharacter x={-145} y={14} scale={0.7} role="pm" mood="happy" facing="right" holding="clipboard" />
            <CartoonCharacter x={-95} y={14} scale={0.7} role="sponsor" mood="happy" facing="left" />
            <text x={65} y={-22} textAnchor="middle" fill={PMP_THEME.emeraldDeep} fontSize={20} fontWeight={900} fontFamily={IBM_ARABIC}>
              إدارة عن كثب (Manage Closely)
            </text>
            <text x={65} y={8} textAnchor="middle" fill={PMP_THEME.inkMuted} fontSize={15} fontFamily={IBM_ARABIC}>
              سلطة عالية + اهتمام عالٍ
            </text>
            <text x={65} y={36} textAnchor="middle" fill={PMP_THEME.emeraldDeep} fontSize={14} fontWeight={800} fontFamily={IBM_MONO}>
              WEEKLY SYNC + CO-DECISION
            </text>
          </g>

          {/* 2. TOP-LEFT: KEEP SATISFIED */}
          <g transform="translate(378, 122)" opacity={active === 1 ? 1 : 0.48}>
            <rect x={-215} y={-82} width={430} height={164} rx={10} fill="#FFFBEB" stroke={PMP_THEME.gold} strokeWidth={active === 1 ? 4 : 2} />
            <CartoonCharacter x={-125} y={14} scale={0.74} role="sponsor" mood="focused" facing="right" holding="key" />
            <text x={65} y={-22} textAnchor="middle" fill="#B45309" fontSize={20} fontWeight={900} fontFamily={IBM_ARABIC}>
              إبقاء راضياً (Keep Satisfied)
            </text>
            <text x={65} y={8} textAnchor="middle" fill={PMP_THEME.inkMuted} fontSize={15} fontFamily={IBM_ARABIC}>
              سلطة عالية + اهتمام منخفض
            </text>
            <text x={65} y={36} textAnchor="middle" fill="#B45309" fontSize={14} fontWeight={800} fontFamily={IBM_MONO}>
              EXEC SUMMARY ONLY
            </text>
          </g>

          {/* 3. BOTTOM-RIGHT: KEEP INFORMED */}
          <g transform="translate(872, 310)" opacity={active === 2 ? 1 : 0.48}>
            <rect x={-215} y={-82} width={430} height={164} rx={10} fill="#F0F9FF" stroke="#0284C7" strokeWidth={active === 2 ? 4 : 2} />
            <CartoonCharacter x={-125} y={14} scale={0.74} role="stakeholder" mood="happy" facing="right" holding="tablet" />
            <text x={65} y={-22} textAnchor="middle" fill="#0369A1" fontSize={20} fontWeight={900} fontFamily={IBM_ARABIC}>
              إبقاء على اطلاع (Keep Informed)
            </text>
            <text x={65} y={8} textAnchor="middle" fill={PMP_THEME.inkMuted} fontSize={15} fontFamily={IBM_ARABIC}>
              سلطة منخفضة + اهتمام عالٍ
            </text>
            <text x={65} y={36} textAnchor="middle" fill="#0369A1" fontSize={14} fontWeight={800} fontFamily={IBM_MONO}>
              REGULAR UPDATES &amp; DEMOS
            </text>
          </g>

          {/* 4. BOTTOM-LEFT: MONITOR */}
          <g transform="translate(378, 310)" opacity={active === 3 ? 1 : 0.48}>
            <rect x={-215} y={-82} width={430} height={164} rx={10} fill="#F8FAFC" stroke="#64748B" strokeWidth={active === 3 ? 4 : 2} />
            <g transform="translate(-125, 0)">
              <circle cx={0} cy={-6} r={22} fill="none" stroke="#64748B" strokeWidth={3} />
              <line x1={16} y1={10} x2={34} y2={28} stroke="#475569" strokeWidth={5} strokeLinecap="round" />
            </g>
            <text x={65} y={-22} textAnchor="middle" fill="#334155" fontSize={20} fontWeight={900} fontFamily={IBM_ARABIC}>
              مراقبة خفيفة (Monitor)
            </text>
            <text x={65} y={8} textAnchor="middle" fill={PMP_THEME.inkMuted} fontSize={15} fontFamily={IBM_ARABIC}>
              سلطة منخفضة + اهتمام منخفض
            </text>
            <text x={65} y={36} textAnchor="middle" fill="#475569" fontSize={14} fontWeight={800} fontFamily={IBM_MONO}>
              MINIMAL EFFORT // WATCH
            </text>
          </g>
        </svg>
      </div>
    </PmpDossierSheet>
  );
};
