import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter } from '../../design/CartoonStudio';
import { PmpDossierSheet } from '../../design/PmpDossierSheet';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch02Fishbone: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - 8, fps, config: SPRING_CRISP });

  return (
    <PmpDossierSheet
      title="مخطط عظمة السمكة (Ishikawa) — الوصول للسبب الجذري"
      sectionTag="ROOT CAUSE ANALYSIS"
      sheetLabel="PMP 5.4 // 02 / 03"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }} opacity={enter}>
          {/* Main Spine */}
          <line x1={190} y1={220} x2={920} y2={220} stroke={PMP_THEME.emeraldDeep} strokeWidth={6} />
          {/* Problem Head on Right */}
          <rect x={920} y={175} width={220} height={90} rx={12} fill="#FEF2F2" stroke="#DC2626" strokeWidth={3.5} />
          <text x={1030} y={214} textAnchor="middle" fill="#DC2626" fontSize={20} fontWeight={900} fontFamily={IBM_ARABIC}>
            المشكلة / العيب
          </text>
          <text x={1030} y={242} textAnchor="middle" fill="#991B1B" fontSize={13} fontFamily={IBM_MONO}>
            DEFECT EFFECT
          </text>

          {/* 4 Diagonal Bones */}
          {[
            { x: 360, yTop: 75, dir: -1, t: 'الأفراد (People)', s: 'نقص التدريب', c: '#0284C7' },
            { x: 660, yTop: 75, dir: -1, t: 'العمليات (Process)', s: 'غياب قائمة التحقق', c: PMP_THEME.emeraldDeep },
            { x: 360, yTop: 365, dir: 1, t: 'المعدات (Equipment)', s: 'عدم المعايرة', c: '#D97706' },
            { x: 660, yTop: 365, dir: 1, t: 'المواد (Materials)', s: 'مواصفات غير مطابقة', c: '#7C3AED' },
          ].map((b, i) => (
            <g key={i}>
              <line x1={b.x} y1={b.yTop} x2={b.x + 85} y2={220} stroke={b.c} strokeWidth={4} />
              <rect x={b.x - 105} y={b.dir < 0 ? 35 : 345} width={210} height={58} rx={8} fill="#FFFFFF" stroke={b.c} strokeWidth={2.5} />
              <text x={b.x} y={b.dir < 0 ? 60 : 370} textAnchor="middle" fill={b.c} fontSize={17} fontWeight={900} fontFamily={IBM_ARABIC}>
                {b.t}
              </text>
              <text x={b.x} y={b.dir < 0 ? 82 : 392} textAnchor="middle" fill={PMP_THEME.inkMuted} fontSize={13} fontFamily={IBM_ARABIC}>
                {b.s}
              </text>
            </g>
          ))}

          <CartoonCharacter x={115} y={245} scale={0.92} role="pm" mood="focused" facing="right" holding="tablet" />

          <text x={600} y={442} textAnchor="middle" fill={PMP_THEME.ink} fontSize={18} fontWeight={800} fontFamily={IBM_ARABIC}>
            إصلاح العَرَض لا يكفي — عالج السبب الجذري بإجراء تصحيحي لمنع تكرار المشكلة!
          </text>
        </svg>
      </div>
    </PmpDossierSheet>
  );
};
