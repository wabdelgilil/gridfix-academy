import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter } from '../../design/CartoonStudio';
import { EditorialSheet } from '../../design/EditorialSheet';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch02ComplianceRegister: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - 10, fps, config: SPRING_CRISP });
  return (
    <EditorialSheet courseCode="PMP 2026" chapterTitle="سجل الامتثال الحي: قانون ← إجراء ← مالك ← دليل" figureCode="FIG 9.2 // COMPLIANCE REGISTER" sheetLabel="PMP 9.2 // 02 / 03" referenceNote="PMBOK 8TH EDITION • ECO 2026">
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <CartoonCharacter x={150} y={288} scale={0.96} role="pm" mood="happy" facing="right" holding="tablet" />
          <g opacity={enter}>
            <rect x={285} y={120} width={840} height={180} rx={14} fill="#0F172A" stroke={PMP_THEME.emerald} strokeWidth={3} />
            <text x={705} y={165} textAnchor="middle" fill={PMP_THEME.gold} fontSize={17} fontWeight={900} fontFamily={IBM_MONO}>COMPLIANCE REGISTER &amp; ETHICS</text>
            <text x={705} y={212} textAnchor="middle" fill="#FFFFFF" fontSize={18} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              المتطلب القانوني • الإجراء التصميمي • المالك • الدليل • موعد التدقيق
            </text>
            <text x={705} y={252} textAnchor="middle" fill="#A7F3D0" fontSize={16} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              عدم الامتثال خطر عالي الأولوية يُعالج قبل التنفيذ
            </text>
          </g>
          <text x={600} y={405} textAnchor="middle" fill="#0F172A" fontSize={17} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            حدّث سجل الامتثال فور صدور أي تشريع جديد وعدّل التصميم قبل التنفيذ
          </text>
        </svg>
      </div>
    </EditorialSheet>
  );
};
