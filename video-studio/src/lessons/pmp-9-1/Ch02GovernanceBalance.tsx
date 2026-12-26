import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter } from '../../design/CartoonStudio';
import { EditorialSheet } from '../../design/EditorialSheet';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch02GovernanceBalance: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - 10, fps, config: SPRING_CRISP });

  return (
    <EditorialSheet
      courseCode="PMP 2026"
      chapterTitle="التوازن بين الرقابة والتمكين في إطار الحوكمة"
      figureCode="FIG 9.1 // GOVERNANCE FRAMEWORK"
      sheetLabel="PMP 9.1 // 02 / 03"
      referenceNote="PMBOK 8TH EDITION • ECO 2026"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <CartoonCharacter x={180} y={288} scale={0.96} role="sponsor" mood="happy" facing="right" holding="key" />
          <g opacity={enter}>
            <rect x={350} y={120} width={500} height={180} rx={14} fill="#0F172A" stroke={PMP_THEME.emerald} strokeWidth={3} />
            <text x={600} y={162} textAnchor="middle" fill={PMP_THEME.gold} fontSize={17} fontWeight={900} fontFamily={IBM_MONO}>
              STEERING COUNCIL • SPONSOR • PM
            </text>
            <text x={600} y={208} textAnchor="middle" fill="#FFFFFF" fontSize={17} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              الراعي يملك القيمة والميثاق • المدير ينفذ ضمن التفويض
            </text>
            <text x={600} y={248} textAnchor="middle" fill="#A7F3D0" fontSize={16} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              كل قرار يُمرر عبر القناة المعتمدة ويُوثَّق
            </text>
          </g>
          <CartoonCharacter x={1020} y={288} scale={0.96} role="pm" mood="happy" facing="left" holding="tablet" />
          <text x={600} y={405} textAnchor="middle" fill="#0F172A" fontSize={17} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            الحوكمة الفعالة تحمي القيمة دون أن تشل حركة الفريق اليومية
          </text>
        </svg>
      </div>
    </EditorialSheet>
  );
};
