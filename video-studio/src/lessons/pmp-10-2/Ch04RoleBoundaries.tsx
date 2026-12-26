import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter } from '../../design/CartoonStudio';
import { EditorialSheet } from '../../design/EditorialSheet';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch04RoleBoundaries: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - 10, fps, config: SPRING_CRISP });
  const bob = Math.sin(frame * 0.09) * 2;
  return (
    <EditorialSheet courseCode="PMP 2026" chapterTitle="فخ الامتحان في Scrum: حدود الأدوار الثلاثة" figureCode="FIG 10.2 // PO vs SM vs DEVS" sheetLabel="PMP 10.2 // 04 / 05" referenceNote="PMBOK 8TH EDITION • AGILE GUIDE">
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <CartoonCharacter x={150} y={288} bob={bob} scale={0.96} role="pm" mood="happy" facing="right" holding="tablet" />
          <g opacity={enter}>
            <rect x={285} y={120} width={260} height={175} rx={12} fill="#0F172A" stroke="#38BDF8" strokeWidth={3} />
            <text x={415} y={162} textAnchor="middle" fill="#38BDF8" fontSize={15} fontWeight={900} fontFamily={IBM_MONO}>PRODUCT OWNER</text>
            <text x={415} y={215} textAnchor="middle" fill="#FFFFFF" fontSize={15} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>يرتب أولويات Backlog فقط</text>

            <rect x={575} y={120} width={260} height={175} rx={12} fill="#0F172A" stroke={PMP_THEME.gold} strokeWidth={3} />
            <text x={705} y={162} textAnchor="middle" fill={PMP_THEME.gold} fontSize={15} fontWeight={900} fontFamily={IBM_MONO}>SCRUM MASTER</text>
            <text x={705} y={215} textAnchor="middle" fill="#FFFFFF" fontSize={15} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>يزيل العقبات ويحمي العملية</text>

            <rect x={865} y={120} width={260} height={175} rx={12} fill="#064E3B" stroke={PMP_THEME.emerald} strokeWidth={3} />
            <text x={995} y={162} textAnchor="middle" fill="#A7F3D0" fontSize={15} fontWeight={900} fontFamily={IBM_MONO}>DEVELOPERS</text>
            <text x={995} y={215} textAnchor="middle" fill="#FFFFFF" fontSize={15} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>يقدّرون الجهد وينفذون ذاتياً</text>
          </g>
          <text x={600} y={405} textAnchor="middle" fill="#0F172A" fontSize={17} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            ممنوع أن يفرض الـ PO طريقة التنفيذ، وممنوع أن يغير أحد هدف السبرنت في منتصفه
          </text>
        </svg>
      </div>
    </EditorialSheet>
  );
};
