import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter } from '../../design/CartoonStudio';
import { EditorialSheet } from '../../design/EditorialSheet';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch02ThreeQuestions: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const q1 = spring({ frame: frame - 10, fps, config: SPRING_CRISP });
  const q2 = spring({ frame: frame - 35, fps, config: SPRING_CRISP });
  const q3 = spring({ frame: frame - 60, fps, config: SPRING_CRISP });

  return (
    <EditorialSheet
      courseCode="PMP 2026"
      chapterTitle="الأسئلة الثلاثة في أي تقرير أداء احترافي"
      figureCode="FIG 7.2 // STATUS • PROGRESS • FORECAST"
      sheetLabel="PMP 7.2 // 02 / 03"
      referenceNote="PMBOK 8TH EDITION • ECO 2026"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <CartoonCharacter x={165} y={288} scale={1.0} role="pm" mood="happy" facing="right" holding="tablet" />

          {/* 3 Pillars of Reporting */}
          <g opacity={q1}>
            <rect x={320} y={105} width={240} height={210} rx={14} fill="#0F172A" stroke="#38BDF8" strokeWidth={3} />
            <text x={440} y={148} textAnchor="middle" fill="#38BDF8" fontSize={16} fontWeight={900} fontFamily={IBM_MONO}>
              1. STATUS
            </text>
            <text x={440} y={195} textAnchor="middle" fill="#FFFFFF" fontSize={20} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              أين نحن الآن؟
            </text>
            <text x={440} y={240} textAnchor="middle" fill="#CBD5E1" fontSize={15} fontWeight={700} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              الوضع مقابل الخط الأساس
            </text>
          </g>

          <g opacity={q2}>
            <rect x={600} y={105} width={240} height={210} rx={14} fill="#0F172A" stroke={PMP_THEME.gold} strokeWidth={3} />
            <text x={720} y={148} textAnchor="middle" fill={PMP_THEME.gold} fontSize={16} fontWeight={900} fontFamily={IBM_MONO}>
              2. FORECAST
            </text>
            <text x={720} y={195} textAnchor="middle" fill="#FFFFFF" fontSize={20} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              ما الذي سيحدث؟
            </text>
            <text x={720} y={240} textAnchor="middle" fill="#CBD5E1" fontSize={15} fontWeight={700} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              توقع EAC وزمن الانتهاء
            </text>
          </g>

          <g opacity={q3}>
            <rect x={880} y={105} width={240} height={210} rx={14} fill="#064E3B" stroke={PMP_THEME.emerald} strokeWidth={3} />
            <text x={1000} y={148} textAnchor="middle" fill="#A7F3D0" fontSize={16} fontWeight={900} fontFamily={IBM_MONO}>
              3. DECISION
            </text>
            <text x={1000} y={195} textAnchor="middle" fill="#FFFFFF" fontSize={20} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              ماذا نحتاج منك؟
            </text>
            <text x={1000} y={240} textAnchor="middle" fill="#D1FAE5" fontSize={15} fontWeight={700} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              قرار وتاريخ ومصدر موثق
            </text>
          </g>

          <text x={600} y={405} textAnchor="middle" fill="#0F172A" fontSize={17} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            لا ترسل تقرير حالة بالصفات مثل «ممتاز»؛ اكتب الرقم والمصدر والإجراء المطلوب
          </text>
        </svg>
      </div>
    </EditorialSheet>
  );
};
