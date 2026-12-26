import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter } from '../../design/CartoonStudio';
import { EditorialSheet } from '../../design/EditorialSheet';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch04CrossTeamSync: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - 10, fps, config: SPRING_CRISP });
  const bob = Math.sin(frame * 0.09) * 2;
  return (
    <EditorialSheet courseCode="PMP 2026" chapterTitle="التنسيق بين فرق CPM و Scrum عبر لوحة قرارات موحدة" figureCode="FIG 10.4 // HYBRID SYNC" sheetLabel="PMP 10.4 // 04 / 05" referenceNote="PMBOK 8TH EDITION • AGILE GUIDE">
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <CartoonCharacter x={155} y={288} bob={bob} scale={0.96} role="pm" mood="happy" facing="right" holding="clipboard" />
          <g opacity={enter}>
            <rect x={305} y={115} width={815} height={190} rx={14} fill="#0F172A" stroke={PMP_THEME.emerald} strokeWidth={3} />
            <text x={712} y={160} textAnchor="middle" fill={PMP_THEME.gold} fontSize={17} fontWeight={900} fontFamily={IBM_MONO}>SINGLE DECISION BOARD • SHARED CADENCE</text>
            <text x={712} y={210} textAnchor="middle" fill="#FFFFFF" fontSize={17} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              بنية تحتية (CPM) + واجهة خدمات (Scrum) + بوابة ميزانية ربع سنوية
            </text>
            <text x={712} y={252} textAnchor="middle" fill="#A7F3D0" fontSize={16} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              بوابة المرحلة تظل نقطة قرار تنبؤية لضبط التمويل والامتثال
            </text>
          </g>
          <text x={600} y={405} textAnchor="middle" fill="#0F172A" fontSize={17} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            اسأل في الامتحان: أي أجزاء المشروع تحتاج استقراراً وأيها يحتاج تعلماً سريعاً؟
          </text>
        </svg>
      </div>
    </EditorialSheet>
  );
};
