import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { PmpDossierSheet } from '../../design/PmpDossierSheet';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch02RegisterFile: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const c1 = spring({ frame: frame - 10, fps, config: SPRING_CRISP });
  const c2 = spring({ frame: frame - 26, fps, config: SPRING_CRISP });
  const c3 = spring({ frame: frame - 42, fps, config: SPRING_CRISP });
  const pulse = 0.85 + 0.15 * Math.sin(frame * 0.14);

  return (
    <PmpDossierSheet
      title="سجل أصحاب المصلحة (Stakeholder Register) — ماذا يضم؟"
      sectionTag="STAKEHOLDER REGISTER"
      sheetLabel="PMP 2.5 // 02 / 05"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '12px 32px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          {/* MASTER FOLDER TAB HEADER */}
          <path d="M 40 44 H 280 L 310 74 H 1160 V 440 H 40 Z" fill="#FFFFFF" stroke={PMP_THEME.emeraldDeep} strokeWidth={2.5} />
          <rect x={40} y={44} width={240} height={30} fill={PMP_THEME.emeraldDeep} />
          <text x={160} y={64} textAnchor="middle" fill="#FFFFFF" fontSize={13} fontWeight={800} fontFamily={IBM_MONO}>
            STAKEHOLDER_REGISTER.DB
          </text>

          {/* CARD 1: IDENTIFICATION & ROLE */}
          <g opacity={c1} transform="translate(75, 108)">
            <rect x={0} y={0} width={320} height={295} rx={8} fill="#F8FAFC" stroke={PMP_THEME.emeraldDeep} strokeWidth={2} />
            <rect x={0} y={0} width={320} height={38} rx={8} fill="#ECFDF5" />
            <text x={160} y={25} textAnchor="middle" fill={PMP_THEME.emeraldDeep} fontSize={14} fontWeight={800} fontFamily={IBM_MONO}>
              01 // IDENTIFICATION
            </text>
            {/* Vector ID Badge */}
            <g transform="translate(160, 118)">
              <rect x={-54} y={-40} width={108} height={74} rx={8} fill="#FFFFFF" stroke={PMP_THEME.emeraldDeep} strokeWidth={2.5} />
              <rect x={-14} y={-50} width={28} height={14} rx={4} fill={PMP_THEME.gold} />
              {/* Avatar */}
              <circle cx={-26} cy={-8} r={12} fill={PMP_THEME.emeraldDeep} />
              <path d="M -42 20 C -42 4, -10 4, -10 20 Z" fill={PMP_THEME.emerald} />
              {/* Text lines */}
              <rect x={-2} y={-18} width={42} height={7} rx={3} fill="#94A3B8" />
              <rect x={-2} y={-4} width={32} height={6} rx={3} fill="#CBD5E1" />
              <rect x={-2} y={10} width={38} height={6} rx={3} fill={PMP_THEME.gold} />
            </g>
            <text x={160} y={208} textAnchor="middle" fill={PMP_THEME.emeraldDeep} fontSize={22} fontWeight={800} fontFamily={IBM_ARABIC}>
              الهوية والدور المؤسسي
            </text>
            <text x={160} y={240} textAnchor="middle" fill={PMP_THEME.inkMuted} fontSize={16} fontFamily={IBM_ARABIC}>
              الاسم، المنصب، القسم، ومستوى النفوذ
            </text>
            <text x={160} y={266} textAnchor="middle" fill={PMP_THEME.inkMuted} fontSize={16} fontFamily={IBM_ARABIC}>
              وموقع التأثير في المشروع
            </text>
          </g>

          {/* CARD 2: EXPECTATIONS & CONCERNS */}
          <g opacity={c2} transform="translate(440, 108)">
            <rect x={0} y={0} width={320} height={295} rx={8} fill="#F8FAFC" stroke={PMP_THEME.gold} strokeWidth={2} />
            <rect x={0} y={0} width={320} height={38} rx={8} fill="#FEF3C7" />
            <text x={160} y={25} textAnchor="middle" fill="#92400E" fontSize={14} fontWeight={800} fontFamily={IBM_MONO}>
              02 // EXPECTATIONS
            </text>
            {/* Vector Target Bullseye */}
            <g transform="translate(160, 118)">
              <circle cx={0} cy={-4} r={42} fill="#FFFBEB" stroke={PMP_THEME.gold} strokeWidth={2.5} />
              <circle cx={0} cy={-4} r={26} fill="none" stroke={PMP_THEME.emeraldDeep} strokeWidth={2.5} />
              <circle cx={0} cy={-4} r={10 * pulse} fill={PMP_THEME.crimson} />
              <line x1={20} y1={-24} x2={46} y2={-48} stroke={PMP_THEME.emeraldDeep} strokeWidth={3} strokeLinecap="round" />
              <polygon points="18,-22 28,-22 22,-28" fill={PMP_THEME.emeraldDeep} />
            </g>
            <text x={160} y={208} textAnchor="middle" fill={PMP_THEME.emeraldDeep} fontSize={22} fontWeight={800} fontFamily={IBM_ARABIC}>
              التوقعات والمخاوف
            </text>
            <text x={160} y={240} textAnchor="middle" fill={PMP_THEME.inkMuted} fontSize={16} fontFamily={IBM_ARABIC}>
              المتطلبات الرئيسية، ومعايير النجاح
            </text>
            <text x={160} y={266} textAnchor="middle" fill={PMP_THEME.inkMuted} fontSize={16} fontFamily={IBM_ARABIC}>
              وما يخشاه من مخاطر التغيير
            </text>
          </g>

          {/* CARD 3: CLASSIFICATION & STRATEGY */}
          <g opacity={c3} transform="translate(805, 108)">
            <rect x={0} y={0} width={320} height={295} rx={8} fill="#F8FAFC" stroke="#0284C7" strokeWidth={2} />
            <rect x={0} y={0} width={320} height={38} rx={8} fill="#E0F2FE" />
            <text x={160} y={25} textAnchor="middle" fill="#0369A1" fontSize={14} fontWeight={800} fontFamily={IBM_MONO}>
              03 // STRATEGY
            </text>
            {/* Vector Mini 2x2 Grid */}
            <g transform="translate(160, 118)">
              <rect x={-44} y={-44} width={40} height={40} rx={4} fill="#FEF3C7" stroke={PMP_THEME.gold} strokeWidth={2} />
              <rect x={4} y={-44} width={40} height={40} rx={4} fill="#ECFDF5" stroke={PMP_THEME.emeraldDeep} strokeWidth={2} />
              <rect x={-44} y={4} width={40} height={40} rx={4} fill="#F1F5F9" stroke="#94A3B8" strokeWidth={2} />
              <rect x={4} y={4} width={40} height={40} rx={4} fill="#E0F2FE" stroke="#0284C7" strokeWidth={2} />
              <circle cx={24} cy={-24} r={7} fill={PMP_THEME.emerald} />
              <circle cx={-24} cy={-24} r={5} fill={PMP_THEME.gold} />
            </g>
            <text x={160} y={208} textAnchor="middle" fill={PMP_THEME.emeraldDeep} fontSize={22} fontWeight={800} fontFamily={IBM_ARABIC}>
              التصنيف والاستراتيجية
            </text>
            <text x={160} y={240} textAnchor="middle" fill={PMP_THEME.inkMuted} fontSize={16} fontFamily={IBM_ARABIC}>
              تصنيف السلطة/الاهتمام (Power/Interest)
            </text>
            <text x={160} y={266} textAnchor="middle" fill={PMP_THEME.inkMuted} fontSize={16} fontFamily={IBM_ARABIC}>
              ومدى الدعم أو المقاومة وخطة الإشراك
            </text>
          </g>
        </svg>
      </div>
    </PmpDossierSheet>
  );
};
