import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter } from '../../design/CartoonStudio';
import { EditorialSheet } from '../../design/EditorialSheet';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch02RegisterFields: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - 10, fps, config: SPRING_CRISP });
  return (
    <EditorialSheet courseCode="PMP 2026" chapterTitle="تشريح سجل المخاطر الحي وتحديثه في كل مراجعة" figureCode="FIG 6.3 // LIVING REGISTER FIELDS" sheetLabel="PMP 6.3 // 02 / 05" referenceNote="PMBOK 8TH EDITION • ECO 2026">
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <CartoonCharacter x={150} y={288} scale={0.96} role="pm" mood="happy" facing="right" holding="clipboard" />
          <g opacity={enter}>
            <rect x={290} y={105} width={840} height={205} rx={14} fill="#0F172A" stroke={PMP_THEME.emerald} strokeWidth={3} />
            <text x={710} y={148} textAnchor="middle" fill={PMP_THEME.gold} fontSize={17} fontWeight={900} fontFamily={IBM_MONO}>RISK REGISTER LIVING COLUMNS</text>
            <text x={710} y={198} textAnchor="middle" fill="#FFFFFF" fontSize={17} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              المعرّف والوصف • السبب الجذري • الفئة • الاحتمال × الأثر = الدرجة
            </text>
            <text x={710} y={248} textAnchor="middle" fill="#A7F3D0" fontSize={17} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              المالك (Owner) • المحفّز (Trigger) • الاستجابة • الحالة (Open/Closed)
            </text>
          </g>
          <text x={600} y={405} textAnchor="middle" fill="#0F172A" fontSize={17} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            المراجعة الدورية ترفع الدرجات المتغيرة وتضيف مخاطر جديدة وتغلق المنتهي منها
          </text>
        </svg>
      </div>
    </EditorialSheet>
  );
};
