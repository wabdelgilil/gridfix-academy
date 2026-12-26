import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter } from '../../design/CartoonStudio';
import { EditorialSheet } from '../../design/EditorialSheet';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch02MockJump: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const b1 = spring({ frame: frame - 10, fps, config: SPRING_CRISP });
  const b2 = spring({ frame: frame - 42, fps, config: SPRING_CRISP });
  const h1 = interpolate(b1, [0, 1], [0, 145]);
  const h2 = interpolate(b2, [0, 1], [0, 195]);

  return (
    <EditorialSheet courseCode="PMP 2026" chapterTitle="المحاكي أداة تشخيص: قفزة من 63.9% إلى 77.8% خلال أسبوعين" figureCode="FIG 11.1 // DIAGNOSTIC MOCK JUMP" sheetLabel="PMP 11.1 // 02 / 03" referenceNote="PMBOK 8TH EDITION • ECO 2026">
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <line x1={380} y1={345} x2={930} y2={345} stroke="#334155" strokeWidth={3} />
          <line x1={380} y1={95} x2={380} y2={345} stroke="#334155" strokeWidth={3} />

          <rect x={460} y={345 - h1} width={125} height={h1} rx={8} fill="#F59E0B" />
          <text x={522} y={334 - h1} textAnchor="middle" fill="#92400E" fontSize={20} fontWeight={900} fontFamily={IBM_MONO} opacity={b1}>63.9% (115/180)</text>
          <text x={522} y={376} textAnchor="middle" fill="#0F172A" fontSize={14} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>المحاولة الأولى (تشخيص)</text>

          <rect x={710} y={345 - h2} width={125} height={h2} rx={8} fill={PMP_THEME.emerald} />
          <text x={772} y={334 - h2} textAnchor="middle" fill="#065F46" fontSize={20} fontWeight={900} fontFamily={IBM_MONO} opacity={b2}>77.8% (140/180)</text>
          <text x={772} y={376} textAnchor="middle" fill="#0F172A" fontSize={14} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>بعد مراجعة بيئة الأعمال</text>

          <CartoonCharacter x={180} y={278} scale={0.98} role="pm" mood="happy" facing="right" holding="clipboard" />
          <text x={600} y={425} textAnchor="middle" fill="#0F172A" fontSize={17} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            صنّف أخطاءك حسب المجال والمهمة، وحوّل كل خطأ إلى درس مركّز
          </text>
        </svg>
      </div>
    </EditorialSheet>
  );
};
