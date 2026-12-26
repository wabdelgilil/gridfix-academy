import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter } from '../../design/CartoonStudio';
import { EditorialSheet } from '../../design/EditorialSheet';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch02Scrum353: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - 10, fps, config: SPRING_CRISP });
  return (
    <EditorialSheet courseCode="PMP 2026" chapterTitle="خريطة Scrum 3-5-3 ومعيار الإنجاز (Definition of Done)" figureCode="FIG 10.2 // SCRUM 3-5-3" sheetLabel="PMP 10.2 // 02 / 03" referenceNote="PMBOK 8TH EDITION • AGILE GUIDE">
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <CartoonCharacter x={145} y={288} scale={0.96} role="pm" mood="happy" facing="right" holding="clipboard" />
          <g opacity={enter}>
            <rect x={275} y={125} width={265} height={175} rx={12} fill="#0F172A" stroke="#38BDF8" strokeWidth={3} />
            <text x={407} y={168} textAnchor="middle" fill="#38BDF8" fontSize={16} fontWeight={900} fontFamily={IBM_MONO}>3 ROLES</text>
            <text x={407} y={218} textAnchor="middle" fill="#FFFFFF" fontSize={15} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>PO (القيمة) • SM (العوائق) • فريق</text>

            <rect x={575} y={125} width={265} height={175} rx={12} fill="#0F172A" stroke={PMP_THEME.gold} strokeWidth={3} />
            <text x={707} y={168} textAnchor="middle" fill={PMP_THEME.gold} fontSize={16} fontWeight={900} fontFamily={IBM_MONO}>5 EVENTS</text>
            <text x={707} y={218} textAnchor="middle" fill="#FFFFFF" fontSize={15} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>Sprint • Planning • Daily • Review • Retro</text>

            <rect x={875} y={125} width={265} height={175} rx={12} fill="#064E3B" stroke={PMP_THEME.emerald} strokeWidth={3} />
            <text x={1007} y={168} textAnchor="middle" fill="#A7F3D0" fontSize={16} fontWeight={900} fontFamily={IBM_MONO}>3 ARTIFACTS + DoD</text>
            <text x={1007} y={218} textAnchor="middle" fill="#FFFFFF" fontSize={15} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>Backlog • Sprint Backlog • Increment</text>
          </g>
          <text x={600} y={405} textAnchor="middle" fill="#0F172A" fontSize={17} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            ممنوع دخول عنصر للسبرنت بدون معيار إنجاز مكتوب (Definition of Done)
          </text>
        </svg>
      </div>
    </EditorialSheet>
  );
};
