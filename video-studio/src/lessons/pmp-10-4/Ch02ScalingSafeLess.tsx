import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter } from '../../design/CartoonStudio';
import { EditorialSheet } from '../../design/EditorialSheet';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch02ScalingSafeLess: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - 10, fps, config: SPRING_CRISP });
  return (
    <EditorialSheet courseCode="PMP 2026" chapterTitle="التوسّع (Scaling): SAFe و LeSS وحدود الهجين المكتوبة" figureCode="FIG 10.4 // SCALING & BOUNDARIES" sheetLabel="PMP 10.4 // 02 / 03" referenceNote="PMBOK 8TH EDITION • AGILE GUIDE">
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <CartoonCharacter x={150} y={288} scale={0.96} role="pm" mood="happy" facing="right" holding="clipboard" />
          <g opacity={enter}>
            <rect x={285} y={125} width={400} height={165} rx={12} fill="#0F172A" stroke="#38BDF8" strokeWidth={3} />
            <text x={485} y={168} textAnchor="middle" fill="#38BDF8" fontSize={16} fontWeight={900} fontFamily={IBM_MONO}>SCALING (SAFe / LeSS)</text>
            <text x={485} y={215} textAnchor="middle" fill="#FFFFFF" fontSize={16} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>تنسيق فرق متعددة دون سلب استقلالها</text>

            <rect x={720} y={125} width={400} height={165} rx={12} fill="#064E3B" stroke={PMP_THEME.emerald} strokeWidth={3} />
            <text x={920} y={168} textAnchor="middle" fill="#A7F3D0" fontSize={16} fontWeight={900} fontFamily={IBM_MONO}>WRITTEN BOUNDARY</text>
            <text x={920} y={215} textAnchor="middle" fill="#FFFFFF" fontSize={16} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>توثيق الحزم التنبؤية والرشيقة في الخطة</text>
          </g>
          <text x={600} y={405} textAnchor="middle" fill="#0F172A" fontSize={17} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            لا تسمح لفريق باستخدام قواعد النهج الآخر دون سجل قرارات مشترك
          </text>
        </svg>
      </div>
    </EditorialSheet>
  );
};
