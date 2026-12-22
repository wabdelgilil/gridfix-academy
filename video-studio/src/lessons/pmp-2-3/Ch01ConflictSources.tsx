import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { PmpDossierSheet } from '../../design/PmpDossierSheet';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch01ConflictSources: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const v1 = spring({ frame: frame - 8, fps, config: SPRING_CRISP });
  const v2 = spring({ frame: frame - 24, fps, config: SPRING_CRISP });
  const v3 = spring({ frame: frame - 40, fps, config: SPRING_CRISP });
  const v4 = spring({ frame: frame - 56, fps, config: SPRING_CRISP });
  const tug = Math.sin(frame * 0.2) * 8;
  const clockHand = (frame * 6) % 360;

  return (
    <PmpDossierSheet
      title="أشهر 4 مصادر للصراع في المشاريع — لماذا يختلف الفريق؟"
      sectionTag="CONFLICT SOURCES"
      sheetLabel="PMP 2.3 // 01 / 05"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          {/* Crosshair Stage Dividers */}
          <line x1={600} y1={24} x2={600} y2={446} stroke="#CBD5E1" strokeWidth={2} strokeDasharray="6,6" />
          <line x1={40} y1={235} x2={1160} y2={235} stroke="#CBD5E1" strokeWidth={2} strokeDasharray="6,6" />

          {/* 1. SCHEDULE (TOP-LEFT): TWO LEADS & TICKING CLOCK */}
          <g opacity={v1} transform="translate(300, 115)">
            {/* Clock */}
            <circle cx={0} cy={-38} r={34} fill="#FEF2F2" stroke="#DC2626" strokeWidth={3} />
            <line x1={0} y1={-38} x2={0} y2={-60} stroke="#DC2626" strokeWidth={3} strokeLinecap="round" />
            <g transform={`translate(0, -38) rotate(${clockHand})`}>
              <line x1={0} y1={0} x2={18} y2={0} stroke="#991B1B" strokeWidth={2.5} strokeLinecap="round" />
            </g>
            {/* Two People Pointing at Clock */}
            <circle cx={-85} cy={-26} r={14} fill="#FDE68A" stroke="#0F172A" strokeWidth={2} />
            <path d="M -102 18 L -96 -8 H -74 L -68 18 Z" fill="#DC2626" />
            <circle cx={85} cy={-26} r={14} fill="#FDE68A" stroke="#0F172A" strokeWidth={2} />
            <path d="M 68 18 L 74 -8 H 96 L 102 18 Z" fill="#475569" />
            <text x={0} y={56} textAnchor="middle" fill="#DC2626" fontSize={21} fontWeight={900} fontFamily={IBM_ARABIC}>
              1. الجدول الزمني (Schedule) — المصدر #1
            </text>
            <text x={0} y={82} textAnchor="middle" fill={PMP_THEME.inkMuted} fontSize={15} fontFamily={IBM_ARABIC}>
              ضغط التسليم وتأخر الاعتماديات بين الفرق
            </text>
          </g>

          {/* 2. PRIORITIES (TOP-RIGHT): TUG OF WAR OVER TASK */}
          <g opacity={v2} transform="translate(900, 115)">
            {/* Tug-of-war Rope & Task Box */}
            <line x1={-90} y1={-12} x2={90} y2={-12} stroke="#92400E" strokeWidth={4} />
            <g transform={`translate(${tug}, -12)`}>
              <rect x={-32} y={-24} width={64} height={40} rx={6} fill="#FEF3C7" stroke="#D97706" strokeWidth={2.5} />
              <text x={0} y={4} textAnchor="middle" fill="#92400E" fontSize={12} fontWeight={900} fontFamily={IBM_MONO}>
                TASK A/B
              </text>
            </g>
            <circle cx={-105} cy={-32} r={14} fill="#FDE68A" stroke="#0F172A" strokeWidth={2} />
            <path d="M -122 14 L -116 -12 H -94 L -88 14 Z" fill="#D97706" />
            <circle cx={105} cy={-32} r={14} fill="#FDE68A" stroke="#0F172A" strokeWidth={2} />
            <path d="M 88 14 L 94 -12 H 116 L 122 14 Z" fill="#0284C7" />
            <text x={0} y={56} textAnchor="middle" fill="#B45309" fontSize={21} fontWeight={900} fontFamily={IBM_ARABIC}>
              2. أولويات المشروع (Priorities)
            </text>
            <text x={0} y={82} textAnchor="middle" fill={PMP_THEME.inkMuted} fontSize={15} fontFamily={IBM_ARABIC}>
              كل قسم يشد العمل نحو أولويته الخاصة
            </text>
          </g>

          {/* 3. RESOURCES (BOTTOM-LEFT): TWO TEAMS REACHING FOR ONE CRANE/SERVER */}
          <g opacity={v3} transform="translate(300, 345)">
            {/* Single Shared Server / Equipment */}
            <rect x={-26} y={-62} width={52} height={70} rx={6} fill="#E0F2FE" stroke="#0284C7" strokeWidth={2.5} />
            <line x1={-14} y1={-44} x2={14} y2={-44} stroke="#0284C7" strokeWidth={3} />
            <line x1={-14} y1={-28} x2={14} y2={-28} stroke="#0284C7" strokeWidth={3} />
            <circle cx={0} cy={-10} r={5} fill="#DC2626" />
            {/* Two Hands Reaching */}
            <path d="M -85 -28 L -34 -28" stroke="#0284C7" strokeWidth={6} strokeLinecap="round" />
            <path d="M 85 -28 L 34 -28" stroke={PMP_THEME.emeraldDeep} strokeWidth={6} strokeLinecap="round" />
            <circle cx={-100} cy={-38} r={14} fill="#FDE68A" stroke="#0F172A" strokeWidth={2} />
            <circle cx={100} cy={-38} r={14} fill="#FDE68A" stroke="#0F172A" strokeWidth={2} />
            <text x={0} y={48} textAnchor="middle" fill="#0369A1" fontSize={21} fontWeight={900} fontFamily={IBM_ARABIC}>
              3. ندرة الموارد (Resources)
            </text>
            <text x={0} y={74} textAnchor="middle" fill={PMP_THEME.inkMuted} fontSize={15} fontFamily={IBM_ARABIC}>
              التنافس على نفس المهندسين أو المعدات المحدودة
            </text>
          </g>

          {/* 4. TECHNICAL OPINIONS (BOTTOM-RIGHT): TWO ENGINEERS WITH DIFFERENT BLUEPRINTS */}
          <g opacity={v4} transform="translate(900, 345)">
            {/* Two Engineers with Blueprints A vs B */}
            <circle cx={-75} cy={-44} r={14} fill="#FDE68A" stroke="#0F172A" strokeWidth={2} />
            <rect x={-52} y={-58} width={34} height={24} rx={3} fill="#ECFDF5" stroke={PMP_THEME.emeraldDeep} strokeWidth={2} />
            <text x={-35} y={-41} textAnchor="middle" fill={PMP_THEME.emeraldDeep} fontSize={12} fontWeight={900} fontFamily={IBM_MONO}>
              X
            </text>

            <text x={0} y={-36} textAnchor="middle" fill={PMP_THEME.gold} fontSize={18} fontWeight={900} fontFamily={IBM_MONO}>
              VS
            </text>

            <circle cx={75} cy={-44} r={14} fill="#FDE68A" stroke="#0F172A" strokeWidth={2} />
            <rect x={18} y={-58} width={34} height={24} rx={3} fill="#F0F9FF" stroke="#0284C7" strokeWidth={2} />
            <text x={35} y={-41} textAnchor="middle" fill="#0284C7" fontSize={12} fontWeight={900} fontFamily={IBM_MONO}>
              Y
            </text>

            <text x={0} y={48} textAnchor="middle" fill={PMP_THEME.emeraldDeep} fontSize={21} fontWeight={900} fontFamily={IBM_ARABIC}>
              4. الآراء التقنية (Technical Opinions)
            </text>
            <text x={0} y={74} textAnchor="middle" fill={PMP_THEME.inkMuted} fontSize={15} fontFamily={IBM_ARABIC}>
              اختلاف المهندسين حول أفضل حل معماري أو تنفيذي
            </text>
          </g>
        </svg>
      </div>
    </PmpDossierSheet>
  );
};
