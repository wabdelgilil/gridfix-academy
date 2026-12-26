import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter } from '../../design/CartoonStudio';
import { EditorialSheet } from '../../design/EditorialSheet';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch02VelocityNotWeapon: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - 10, fps, config: SPRING_CRISP });
  return (
    <EditorialSheet courseCode="PMP 2026" chapterTitle="السرعة (Velocity): للتخطيط لا لمقارنة الفرق أو تقليل الجودة" figureCode="FIG 10.5 // AGILE METRICS" sheetLabel="PMP 10.5 // 02 / 03" referenceNote="PMBOK 8TH EDITION • AGILE GUIDE">
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <CartoonCharacter x={150} y={288} scale={0.96} role="pm" mood="happy" facing="right" holding="clipboard" />
          <g opacity={enter}>
            <rect x={285} y={125} width={400} height={165} rx={12} fill="#0F172A" stroke="#38BDF8" strokeWidth={3} />
            <text x={485} y={168} textAnchor="middle" fill="#38BDF8" fontSize={16} fontWeight={900} fontFamily={IBM_MONO}>VELOCITY = PLANNING ONLY</text>
            <text x={485} y={215} textAnchor="middle" fill="#FFFFFF" fontSize={16} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>تُستخدم لتوقع السبرنتات، لا لتقييم الأفراد</text>

            <rect x={720} y={125} width={400} height={165} rx={12} fill="#064E3B" stroke={PMP_THEME.emerald} strokeWidth={3} />
            <text x={920} y={168} textAnchor="middle" fill="#A7F3D0" fontSize={16} fontWeight={900} fontFamily={IBM_MONO}>CHECK DEFECTS &amp; DoD</text>
            <text x={920} y={215} textAnchor="middle" fill="#FFFFFF" fontSize={16} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>قفزة السرعة + ارتفاع العيوب = خفض DoD!</text>
          </g>
          <text x={600} y={405} textAnchor="middle" fill="#0F172A" fontSize={17} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            إذا تحسّن المؤشر بينما تدهورت الجودة، فالمؤشر يُستخدم بشكل خاطئ!
          </text>
        </svg>
      </div>
    </EditorialSheet>
  );
};
