import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter } from '../../design/CartoonStudio';
import { EditorialSheet } from '../../design/EditorialSheet';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch02ContinuousCapture: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - 10, fps, config: SPRING_CRISP });

  return (
    <EditorialSheet
      courseCode="PMP 2026"
      chapterTitle="متى نجمع الدروس المستفادة وكيف نفعّلها في الحوكمة؟"
      figureCode="FIG 8.3 // CONTINUOUS LESSONS LOOP"
      sheetLabel="PMP 8.3 // 02 / 03"
      referenceNote="PMBOK 8TH EDITION • ECO 2026"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <CartoonCharacter x={150} y={288} scale={0.96} role="pm" mood="happy" facing="right" holding="tablet" />

          <g opacity={enter}>
            <rect x={285} y={130} width={250} height={155} rx={12} fill="#0F172A" stroke="#38BDF8" strokeWidth={3} />
            <text x={410} y={170} textAnchor="middle" fill="#38BDF8" fontSize={15} fontWeight={900} fontFamily={IBM_MONO}>1. CONTINUOUS</text>
            <text x={410} y={215} textAnchor="middle" fill="#FFFFFF" fontSize={16} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              عند كل بوابة أو سبرنت Retro
            </text>

            <rect x={575} y={130} width={250} height={155} rx={12} fill="#0F172A" stroke={PMP_THEME.gold} strokeWidth={3} />
            <text x={700} y={170} textAnchor="middle" fill={PMP_THEME.gold} fontSize={15} fontWeight={900} fontFamily={IBM_MONO}>2. CATEGORIZED</text>
            <text x={700} y={215} textAnchor="middle" fill="#FFFFFF" fontSize={16} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              مصنّفة للبحث السريع
            </text>

            <rect x={865} y={130} width={260} height={155} rx={12} fill="#064E3B" stroke={PMP_THEME.emerald} strokeWidth={3} />
            <text x={995} y={170} textAnchor="middle" fill="#A7F3D0" fontSize={15} fontWeight={900} fontFamily={IBM_MONO}>3. IN CHECKLISTS</text>
            <text x={995} y={215} textAnchor="middle" fill="#FFFFFF" fontSize={16} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              مدمجة في قوائم المراجعة
            </text>
          </g>

          <text x={600} y={405} textAnchor="middle" fill="#0F172A" fontSize={17} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            لا تنتظر الإغلاق لتسجيل الدروس! اجمعها أولاً بأول وفعّلها في المشروع التالي
          </text>
        </svg>
      </div>
    </EditorialSheet>
  );
};
