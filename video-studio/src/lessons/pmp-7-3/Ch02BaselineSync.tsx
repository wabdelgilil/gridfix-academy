import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter } from '../../design/CartoonStudio';
import { EditorialSheet } from '../../design/EditorialSheet';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch02BaselineSync: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s1 = spring({ frame: frame - 8, fps, config: SPRING_CRISP });
  const s2 = spring({ frame: frame - 32, fps, config: SPRING_CRISP });
  const s3 = spring({ frame: frame - 56, fps, config: SPRING_CRISP });

  return (
    <EditorialSheet
      courseCode="PMP 2026"
      chapterTitle="خطوات التحكم بالتغيير وتحديث الخط الأساسي"
      figureCode="FIG 7.3 // 4-STEP CHANGE FLOW"
      sheetLabel="PMP 7.3 // 02 / 03"
      referenceNote="PMBOK 8TH EDITION • ECO 2026"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <CartoonCharacter x={150} y={288} scale={0.96} role="pm" mood="happy" facing="right" holding="clipboard" />

          <g opacity={s1}>
            <rect x={280} y={135} width={250} height={150} rx={12} fill="#0F172A" stroke="#38BDF8" strokeWidth={3} />
            <text x={405} y={175} textAnchor="middle" fill="#38BDF8" fontSize={15} fontWeight={900} fontFamily={IBM_MONO}>1. LOG &amp; ANALYZE</text>
            <text x={405} y={220} textAnchor="middle" fill="#FFFFFF" fontSize={17} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              تسجيل الطلب وحساب أثره
            </text>
          </g>

          <g opacity={s2}>
            <rect x={575} y={135} width={250} height={150} rx={12} fill="#0F172A" stroke={PMP_THEME.gold} strokeWidth={3} />
            <text x={700} y={175} textAnchor="middle" fill={PMP_THEME.gold} fontSize={15} fontWeight={900} fontFamily={IBM_MONO}>2. CCB DECISION</text>
            <text x={700} y={220} textAnchor="middle" fill="#FFFFFF" fontSize={17} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              موافقة / رفض / تأجيل
            </text>
          </g>

          <g opacity={s3}>
            <rect x={870} y={135} width={260} height={150} rx={12} fill="#064E3B" stroke={PMP_THEME.emerald} strokeWidth={3} />
            <text x={1000} y={175} textAnchor="middle" fill="#A7F3D0" fontSize={15} fontWeight={900} fontFamily={IBM_MONO}>3. UPDATE BASELINE</text>
            <text x={1000} y={220} textAnchor="middle" fill="#FFFFFF" fontSize={17} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              تحديث الخطوط الأساسية فوراً
            </text>
          </g>

          <text x={600} y={405} textAnchor="middle" fill="#0F172A" fontSize={17} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            أي طلب طارئ يمر عبر مسار سريع معلن مسبقاً — لا عبر الفوضى بلا سجل!
          </text>
        </svg>
      </div>
    </EditorialSheet>
  );
};
