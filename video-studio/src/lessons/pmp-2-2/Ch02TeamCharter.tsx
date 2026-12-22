import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { PmpDossierSheet } from '../../design/PmpDossierSheet';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch02TeamCharter: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const docEnter = spring({ frame: frame - 8, fps, config: SPRING_CRISP });
  const c1 = spring({ frame: frame - 22, fps, config: SPRING_CRISP });
  const c2 = spring({ frame: frame - 36, fps, config: SPRING_CRISP });
  const c3 = spring({ frame: frame - 50, fps, config: SPRING_CRISP });
  const c4 = spring({ frame: frame - 64, fps, config: SPRING_CRISP });

  const sealScale = spring({ frame: frame - 75, fps, config: SPRING_CRISP });
  const clockHand = (frame * 2.2) % 360;
  const checkDraw = interpolate(frame, [68, 92], [40, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <PmpDossierSheet
      title="ميثاق الفريق (Team Charter) — دستور العمل المشترك"
      sectionTag="TEAM CHARTER"
      sheetLabel="PMP 2.2 // 02 / 05"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '10px 30px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          {/* LEFT: ILLUSTRATED TEAM CHARTER DOCUMENT */}
          <g opacity={docEnter} transform={`translate(50, 32)`}>
            {/* Shadow */}
            <rect x={8} y={8} width={340} height={400} rx={8} fill="rgba(15, 23, 42, 0.12)" />
            {/* Document Base */}
            <rect x={0} y={0} width={340} height={400} rx={8} fill="#FFFFFF" stroke={PMP_THEME.emeraldDeep} strokeWidth={2.5} />
            {/* Header Band */}
            <rect x={0} y={0} width={340} height={64} rx={8} fill={PMP_THEME.emeraldDeep} />
            <text x={170} y={32} textAnchor="middle" fill="#FFFFFF" fontSize={18} fontWeight={800} fontFamily={IBM_ARABIC}>
              ميثاق الفريق (Team Charter)
            </text>
            <text x={170} y={52} textAnchor="middle" fill={PMP_THEME.gold} fontSize={11} fontWeight={700} fontFamily={IBM_MONO}>
              SOCIAL CONTRACT // AGILE &amp; HYBRID
            </text>

            {/* Stylized Charter Clauses */}
            {[96, 146, 196, 246].map((y, idx) => (
              <g key={idx}>
                <rect x={28} y={y} width={16} height={16} rx={3} fill={PMP_THEME.emeraldSoft} stroke={PMP_THEME.emeraldDeep} strokeWidth={1.5} />
                <path d={`M 31 ${y + 8} L 35 ${y + 12} L 41 ${y + 5}`} fill="none" stroke={PMP_THEME.emeraldDeep} strokeWidth={2} />
                <rect x={56} y={y + 2} width={220 - idx * 18} height={8} rx={4} fill="#CBD5E1" />
                <rect x={56} y={y + 16} width={160} height={6} rx={3} fill="#E2E8F0" />
              </g>
            ))}

            {/* Signature Line + Golden Wax Seal */}
            <line x1={32} y1={338} x2={210} y2={338} stroke={PMP_THEME.inkMuted} strokeWidth={1.5} />
            <text x={120} y={358} textAnchor="middle" fill={PMP_THEME.inkMuted} fontSize={12} fontFamily={IBM_MONO}>
              SIGNED BY ALL TEAM MEMBERS
            </text>
            <g transform={`translate(270, 330) scale(${sealScale})`}>
              <circle cx={0} cy={0} r={32} fill={PMP_THEME.gold} stroke="#B45309" strokeWidth={2} />
              <circle cx={0} cy={0} r={24} fill="none" stroke="#FFFBEB" strokeWidth={1.5} strokeDasharray="3,3" />
              <text x={0} y={5} textAnchor="middle" fill="#78350F" fontSize={11} fontWeight={900} fontFamily={IBM_MONO}>
                AGREED
              </text>
            </g>
          </g>

          {/* CONNECTING BRANCH LINES */}
          <g stroke={PMP_THEME.emeraldDeep} strokeWidth={2} fill="none" strokeDasharray="6,4">
            <path d="M 390 135 C 440 135, 440 90, 485 90" opacity={c1} />
            <path d="M 390 195 C 440 195, 440 190, 485 190" opacity={c2} />
            <path d="M 390 255 C 440 255, 440 290, 485 290" opacity={c3} />
            <path d="M 390 315 C 440 315, 440 390, 485 390" opacity={c4} />
          </g>

          {/* RIGHT: 4 VECTOR PILLARS */}
          {/* 1. Overlap Hours */}
          <g opacity={c1} transform="translate(490, 42)">
            <rect x={0} y={0} width={660} height={86} rx={8} fill="#FFFFFF" stroke={PMP_THEME.emeraldDeep} strokeWidth={2} />
            <g transform="translate(52, 43)">
              <circle cx={0} cy={0} r={26} fill="#ECFDF5" stroke={PMP_THEME.emeraldDeep} strokeWidth={2.5} />
              <path d="M 0 -20 A 20 20 0 0 1 17 10" fill="none" stroke={PMP_THEME.gold} strokeWidth={4} strokeLinecap="round" />
              <line x1={0} y1={0} x2={0} y2={-14} stroke={PMP_THEME.emeraldDeep} strokeWidth={2.5} strokeLinecap="round" />
              <g transform={`rotate(${clockHand})`}>
                <line x1={0} y1={0} x2={12} y2={0} stroke={PMP_THEME.crimson} strokeWidth={2} strokeLinecap="round" />
              </g>
              <circle cx={0} cy={0} r={3} fill={PMP_THEME.emeraldDeep} />
            </g>
            <text x={630} y={36} textAnchor="end" fill={PMP_THEME.emeraldDeep} fontSize={20} fontWeight={800} fontFamily={IBM_ARABIC}>
              ساعات التداخل المشترك (Core Overlap Hours)
            </text>
            <text x={630} y={64} textAnchor="end" fill={PMP_THEME.inkMuted} fontSize={16} fontFamily={IBM_ARABIC}>
              تحديد نافذة زمنية موحدة للفرق الموزعة عبر القارات
            </text>
          </g>

          {/* 2. Comms Rules */}
          <g opacity={c2} transform="translate(490, 142)">
            <rect x={0} y={0} width={660} height={86} rx={8} fill="#FFFFFF" stroke={PMP_THEME.emeraldDeep} strokeWidth={2} />
            <g transform="translate(52, 43)">
              <rect x={-26} y={-20} width={34} height={24} rx={5} fill={PMP_THEME.emeraldDeep} />
              <polygon points="-16,4 -8,4 -16,12" fill={PMP_THEME.emeraldDeep} />
              <rect x={-4} y={-6} width={30} height={22} rx={5} fill={PMP_THEME.gold} />
              <polygon points="14,16 20,16 20,23" fill={PMP_THEME.gold} />
            </g>
            <text x={630} y={36} textAnchor="end" fill={PMP_THEME.emeraldDeep} fontSize={20} fontWeight={800} fontFamily={IBM_ARABIC}>
              قواعد التواصل وزمن الاستجابة (Comms Etiquette)
            </text>
            <text x={630} y={64} textAnchor="end" fill={PMP_THEME.inkMuted} fontSize={16} fontFamily={IBM_ARABIC}>
              متى نكتفي برسالة فورية ومتى نعقد اجتماعاً عاجلاً؟
            </text>
          </g>

          {/* 3. Conflict Resolution */}
          <g opacity={c3} transform="translate(490, 242)">
            <rect x={0} y={0} width={660} height={86} rx={8} fill="#FFFFFF" stroke={PMP_THEME.emeraldDeep} strokeWidth={2} />
            <g transform="translate(52, 43)">
              <line x1={0} y1={-22} x2={0} y2={20} stroke={PMP_THEME.emeraldDeep} strokeWidth={3} />
              <line x1={-14} y1={20} x2={14} y2={20} stroke={PMP_THEME.emeraldDeep} strokeWidth={3} strokeLinecap="round" />
              <line x1={-24} y1={-14} x2={24} y2={-14} stroke={PMP_THEME.gold} strokeWidth={3} strokeLinecap="round" />
              <path d="M -24 -14 L -31 4 L -17 4 Z" fill="none" stroke={PMP_THEME.emeraldDeep} strokeWidth={1.5} />
              <path d="M 24 -14 L 17 4 L 31 4 Z" fill="none" stroke={PMP_THEME.emeraldDeep} strokeWidth={1.5} />
            </g>
            <text x={630} y={36} textAnchor="end" fill={PMP_THEME.emeraldDeep} fontSize={20} fontWeight={800} fontFamily={IBM_ARABIC}>
              آلية حل الخلافات والاحترام المتبادل
            </text>
            <text x={630} y={64} textAnchor="end" fill={PMP_THEME.inkMuted} fontSize={16} fontFamily={IBM_ARABIC}>
              اتفاق مسبق على التصعيد البنّاء ومواجهة الفكرة لا الشخص
            </text>
          </g>

          {/* 4. Definition of Done */}
          <g opacity={c4} transform="translate(490, 342)">
            <rect x={0} y={0} width={660} height={86} rx={8} fill="#FFFFFF" stroke={PMP_THEME.emeraldDeep} strokeWidth={2} />
            <g transform="translate(52, 43)">
              <path d="M 0 -26 L 22 -16 V 4 C 22 16, 0 26, 0 26 C 0 26, -22 16, -22 4 V -16 Z" fill="#ECFDF5" stroke={PMP_THEME.emeraldDeep} strokeWidth={2.5} />
              <path
                d="M -10 0 L -2 8 L 12 -8"
                fill="none"
                stroke={PMP_THEME.emerald}
                strokeWidth={4}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray={40}
                strokeDashoffset={checkDraw}
              />
            </g>
            <text x={630} y={36} textAnchor="end" fill={PMP_THEME.emeraldDeep} fontSize={20} fontWeight={800} fontFamily={IBM_ARABIC}>
              تعريف الإنجاز الموحد (Definition of Done)
            </text>
            <text x={630} y={64} textAnchor="end" fill={PMP_THEME.inkMuted} fontSize={16} fontFamily={IBM_ARABIC}>
              معيار الجودة والاختبار المتفق عليه قبل إغلاق أي مهمة
            </text>
          </g>
        </svg>
      </div>
    </PmpDossierSheet>
  );
};
