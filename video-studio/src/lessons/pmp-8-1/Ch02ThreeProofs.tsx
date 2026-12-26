import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter } from '../../design/CartoonStudio';
import { EditorialSheet } from '../../design/EditorialSheet';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch02ThreeProofs: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const c1 = spring({ frame: frame - 8, fps, config: SPRING_CRISP });
  const c2 = spring({ frame: frame - 32, fps, config: SPRING_CRISP });
  const c3 = spring({ frame: frame - 56, fps, config: SPRING_CRISP });

  return (
    <EditorialSheet
      courseCode="PMP 2026"
      chapterTitle="الأدلة الثلاثة قبل توقيع الإغلاق الرسمي"
      figureCode="FIG 8.1 // CLOSURE GATE"
      sheetLabel="PMP 8.1 // 02 / 03"
      referenceNote="PMBOK 8TH EDITION • ECO 2026"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <CartoonCharacter x={150} y={288} scale={0.96} role="sponsor" mood="happy" facing="right" holding="key" />

          <g opacity={c1}>
            <rect x={280} y={130} width={250} height={155} rx={12} fill="#0F172A" stroke="#38BDF8" strokeWidth={3} />
            <text x={405} y={170} textAnchor="middle" fill="#38BDF8" fontSize={15} fontWeight={900} fontFamily={IBM_MONO}>1. ACCEPTANCE</text>
            <text x={405} y={215} textAnchor="middle" fill="#FFFFFF" fontSize={17} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              قبول رسمي مكتوب من الراعي
            </text>
          </g>

          <g opacity={c2}>
            <rect x={575} y={130} width={250} height={155} rx={12} fill="#0F172A" stroke={PMP_THEME.gold} strokeWidth={3} />
            <text x={700} y={170} textAnchor="middle" fill={PMP_THEME.gold} fontSize={15} fontWeight={900} fontFamily={IBM_MONO}>2. CONTRACTS &amp; PAY</text>
            <text x={700} y={215} textAnchor="middle" fill="#FFFFFF" fontSize={17} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              إغلاق العقود وصفر فواتير معلقة
            </text>
          </g>

          <g opacity={c3}>
            <rect x={870} y={130} width={260} height={155} rx={12} fill="#064E3B" stroke={PMP_THEME.emerald} strokeWidth={3} />
            <text x={1000} y={170} textAnchor="middle" fill="#A7F3D0" fontSize={15} fontWeight={900} fontFamily={IBM_MONO}>3. LESSONS &amp; OPS</text>
            <text x={1000} y={215} textAnchor="middle" fill="#FFFFFF" fontSize={17} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              دروس مسجّلة + نقل الصيانة
            </text>
          </g>

          <text x={600} y={405} textAnchor="middle" fill="#0F172A" fontSize={17} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            مسؤوليات الضمان والصيانة لا تنتهي بالإغلاق، بل تنتقل رسمياً إلى الطرف التشغيلي
          </text>
        </svg>
      </div>
    </EditorialSheet>
  );
};
