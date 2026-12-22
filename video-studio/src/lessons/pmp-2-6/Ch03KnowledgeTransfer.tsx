import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { PmpDossierSheet } from '../../design/PmpDossierSheet';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch03KnowledgeTransfer: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const leftEnter = spring({ frame: frame - 10, fps, config: SPRING_CRISP });
  const rightEnter = spring({ frame: frame - 28, fps, config: SPRING_CRISP });
  const sparkDash = -(frame * 2.5) % 36;

  return (
    <PmpDossierSheet
      title="نقل المعرفة: الصريحة (Explicit) مقابل الضمنية (Tacit)"
      sectionTag="KNOWLEDGE MANAGEMENT"
      sheetLabel="PMP 2.6 // 03 / 05"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '12px 32px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          {/* LEFT: EXPLICIT KNOWLEDGE (CODIFIED MANUALS & DOCS) */}
          <g opacity={leftEnter}>
            <rect x={30} y={24} width={540} height={422} rx={10} fill="#F0F9FF" stroke="#0284C7" strokeWidth={2.5} />
            <rect x={30} y={24} width={540} height={44} rx={10} fill="#0284C7" />
            <text x={300} y={53} textAnchor="middle" fill="#FFFFFF" fontSize={20} fontWeight={800} fontFamily={IBM_ARABIC}>
              المعرفة الصريحة (Explicit Knowledge)
            </text>

            {/* Open Technical Manual Illustration */}
            <g transform="translate(300, 188)">
              {/* Left Page */}
              <path d="M -110 -56 Q -55 -66, 0 -52 V 56 Q -55 44, -110 54 Z" fill="#FFFFFF" stroke="#0284C7" strokeWidth={2.5} />
              {/* Right Page */}
              <path d="M 110 -56 Q 55 -66, 0 -52 V 56 Q 55 44, 110 54 Z" fill="#FFFFFF" stroke="#0284C7" strokeWidth={2.5} />
              {/* Page Content Lines */}
              <line x1={-90} y1={-28} x2={-22} y2={-24} stroke="#0284C7" strokeWidth={3} strokeLinecap="round" />
              <line x1={-90} y1={-6} x2={-28} y2={-2} stroke="#94A3B8" strokeWidth={2.5} strokeLinecap="round" />
              <line x1={-90} y1={16} x2={-20} y2={20} stroke="#94A3B8" strokeWidth={2.5} strokeLinecap="round" />
              <rect x={22} y={-32} width={68} height={36} rx={4} fill="#E0F2FE" stroke="#0284C7" strokeWidth={1.5} />
              <line x1={22} y1={20} x2={88} y2={16} stroke="#94A3B8" strokeWidth={2.5} strokeLinecap="round" />
            </g>

            <rect x={165} y={272} width={270} height={30} rx={15} fill="#E0F2FE" stroke="#0284C7" strokeWidth={1.5} />
            <text x={300} y={292} textAnchor="middle" fill="#0369A1" fontSize={13} fontWeight={800} fontFamily={IBM_MONO}>
              WRITTEN // EASY TO ARCHIVE
            </text>

            <rect x={60} y={322} width={480} height={96} rx={8} fill="#FFFFFF" stroke="#7DD3FC" strokeWidth={1.5} />
            <text x={300} y={356} textAnchor="middle" fill={PMP_THEME.ink} fontSize={18} fontWeight={800} fontFamily={IBM_ARABIC}>
              أدلة التشغيل المكتوبة، الفيديوهات، ووثائق الدروس المستفادة
            </text>
            <text x={300} y={388} textAnchor="middle" fill="#0369A1" fontSize={15} fontWeight={600} fontFamily={IBM_ARABIC}>
              يسهل توثيقها ومشاركتها في مستودع المعرفة (OPAs)
            </text>
          </g>

          {/* RIGHT: TACIT KNOWLEDGE (EXPERIENCE & SHADOWING) */}
          <g opacity={rightEnter}>
            <rect x={630} y={24} width={540} height={422} rx={10} fill="#ECFDF5" stroke={PMP_THEME.emeraldDeep} strokeWidth={2.5} />
            <rect x={630} y={24} width={540} height={44} rx={10} fill={PMP_THEME.emeraldDeep} />
            <text x={900} y={53} textAnchor="middle" fill="#FFFFFF" fontSize={20} fontWeight={800} fontFamily={IBM_ARABIC}>
              المعرفة الضمنية (Tacit Knowledge)
            </text>

            {/* Two People Transferring Experience (Senior -> Junior) */}
            <g transform="translate(900, 188)">
              {/* Senior Expert */}
              <circle cx={-105} cy={-26} r={22} fill={PMP_THEME.emeraldDeep} />
              <path d="M -135 44 C -135 4, -75 4, -75 44 Z" fill={PMP_THEME.emeraldDeep} />
              {/* Junior Member */}
              <circle cx={105} cy={-26} r={22} fill={PMP_THEME.emerald} />
              <path d="M 75 44 C 75 4, 135 4, 135 44 Z" fill={PMP_THEME.emerald} />
              {/* Glowing Neural / Mentorship Transfer Arcs */}
              <path d="M -72 -32 Q 0 -75, 72 -32" fill="none" stroke={PMP_THEME.gold} strokeWidth={3.5} strokeDasharray="8,5" strokeDashoffset={sparkDash} />
              <path d="M -68 -10 Q 0 -38, 68 -10" fill="none" stroke={PMP_THEME.emeraldDeep} strokeWidth={2.5} strokeDasharray="6,4" strokeDashoffset={sparkDash} />
              <circle cx={0} cy={-48} r={14} fill={PMP_THEME.gold} />
              <text x={0} y={-44} textAnchor="middle" fill="#78350F" fontSize={11} fontWeight={900} fontFamily={IBM_MONO}>
                EXP
              </text>
            </g>

            <rect x={765} y={272} width={270} height={30} rx={15} fill="#D1FAE5" stroke={PMP_THEME.emeraldDeep} strokeWidth={1.5} />
            <text x={900} y={292} textAnchor="middle" fill={PMP_THEME.emeraldDeep} fontSize={13} fontWeight={800} fontFamily={IBM_MONO}>
              SHADOWING // PAIR WORK
            </text>

            <rect x={660} y={322} width={480} height={96} rx={8} fill="#FFFFFF" stroke="#6EE7B7" strokeWidth={1.5} />
            <text x={900} y={356} textAnchor="middle" fill={PMP_THEME.ink} fontSize={18} fontWeight={800} fontFamily={IBM_ARABIC}>
              الخبرة العملية والمهارات الشخصية غير المكتوبة
            </text>
            <text x={900} y={388} textAnchor="middle" fill={PMP_THEME.emeraldDeep} fontSize={15} fontWeight={600} fontFamily={IBM_ARABIC}>
              تُنقل بالإقران والملاحظة (Shadowing) وورش العمل الحية
            </text>
          </g>
        </svg>
      </div>
    </PmpDossierSheet>
  );
};
