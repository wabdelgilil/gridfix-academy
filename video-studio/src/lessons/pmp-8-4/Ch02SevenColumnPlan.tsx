import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter } from '../../design/CartoonStudio';
import { EditorialSheet } from '../../design/EditorialSheet';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch02SevenColumnPlan: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - 10, fps, config: SPRING_CRISP });

  return (
    <EditorialSheet
      courseCode="PMP 2026"
      chapterTitle="خطة إدارة الفوائد الحيّة (7 أعمدة حاكمة)"
      figureCode="FIG 8.4 // BENEFITS MANAGEMENT PLAN"
      sheetLabel="PMP 8.4 // 02 / 03"
      referenceNote="PMBOK 8TH EDITION • ECO 2026"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <CartoonCharacter x={140} y={288} scale={0.96} role="pm" mood="happy" facing="right" holding="tablet" />

          <g opacity={enter}>
            <rect x={260} y={110} width={870} height={195} rx={14} fill="#0F172A" stroke={PMP_THEME.emerald} strokeWidth={3} />
            <text x={695} y={152} textAnchor="middle" fill={PMP_THEME.gold} fontSize={17} fontWeight={900} fontFamily={IBM_MONO}>
              LIVING BENEFITS PLAN (UPDATED THROUGHOUT PROJECT)
            </text>
            <text x={695} y={200} textAnchor="middle" fill="#FFFFFF" fontSize={18} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              1. الفائدة  •  2. المالك (Owner)  •  3. المؤشر  •  4. خط الأساس
            </text>
            <text x={695} y={248} textAnchor="middle" fill="#A7F3D0" fontSize={18} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              5. الهدف  •  6. تاريخ القياس  •  7. الضرر الجانبي (Disbenefit) + التخفيف
            </text>
          </g>

          <text x={600} y={405} textAnchor="middle" fill="#0F172A" fontSize={17} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            خطة الفوائد تُحدَّث طوال المشروع ولا تُكتب في تقرير الإغلاق فقط
          </text>
        </svg>
      </div>
    </EditorialSheet>
  );
};
