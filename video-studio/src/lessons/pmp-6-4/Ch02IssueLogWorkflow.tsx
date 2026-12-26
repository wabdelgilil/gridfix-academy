import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter } from '../../design/CartoonStudio';
import { EditorialSheet } from '../../design/EditorialSheet';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch02IssueLogWorkflow: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - 10, fps, config: SPRING_CRISP });
  return (
    <EditorialSheet courseCode="PMP 2026" chapterTitle="مسار سجل المشكلات (Issue Log): توثيق فوري في نفس الجلسة" figureCode="FIG 6.4 // ISSUE LOG WORKFLOW" sheetLabel="PMP 6.4 // 02 / 05" referenceNote="PMBOK 8TH EDITION • ECO 2026">
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <CartoonCharacter x={150} y={288} scale={0.96} role="pm" mood="focused" facing="right" holding="clipboard" />
          <g opacity={enter}>
            <rect x={285} y={120} width={260} height={165} rx={12} fill="#0F172A" stroke="#EF4444" strokeWidth={3} />
            <text x={415} y={162} textAnchor="middle" fill="#FCA5A5" fontSize={15} fontWeight={900} fontFamily={IBM_MONO}>1. LOG IMMEDIATELY</text>
            <text x={415} y={210} textAnchor="middle" fill="#FFFFFF" fontSize={16} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>الوصف + الخطورة + الأثر</text>

            <rect x={575} y={120} width={260} height={165} rx={12} fill="#0F172A" stroke={PMP_THEME.gold} strokeWidth={3} />
            <text x={705} y={162} textAnchor="middle" fill={PMP_THEME.gold} fontSize={15} fontWeight={900} fontFamily={IBM_MONO}>2. OWNER &amp; SLA</text>
            <text x={705} y={210} textAnchor="middle" fill="#FFFFFF" fontSize={16} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>مالك محدد + مهلة 4 ساعات</text>

            <rect x={865} y={120} width={260} height={165} rx={12} fill="#064E3B" stroke={PMP_THEME.emerald} strokeWidth={3} />
            <text x={995} y={162} textAnchor="middle" fill="#A7F3D0" fontSize={15} fontWeight={900} fontFamily={IBM_MONO}>3. ESCALATE IF OVER</text>
            <text x={995} y={210} textAnchor="middle" fill="#FFFFFF" fontSize={16} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>تصعيد للراعي إذا تجاوزت السقف</text>
          </g>
          <text x={600} y={405} textAnchor="middle" fill="#0F172A" fontSize={17} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            لا تترك المشكلة لنقاشات الاجتماعات؛ حوّل الخطر المحقق لسجل المشكلات فوراً
          </text>
        </svg>
      </div>
    </EditorialSheet>
  );
};
