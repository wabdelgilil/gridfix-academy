import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { EditorialSheet } from '../../design/EditorialSheet';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch02QualitativeMatrix: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - 10, fps, config: SPRING_CRISP });

  const cells = [
    { r: 0, c: 0, color: '#F59E0B' }, { r: 0, c: 1, color: '#DC2626' }, { r: 0, c: 2, color: '#DC2626', label: 'R1 (HIGH)' },
    { r: 1, c: 0, color: '#16A34A' }, { r: 1, c: 1, color: '#F59E0B', label: 'R2 (MED)' }, { r: 1, c: 2, color: '#DC2626' },
    { r: 2, c: 0, color: '#16A34A', label: 'R3 (LOW)' }, { r: 2, c: 1, color: '#16A34A' }, { r: 2, c: 2, color: '#F59E0B' },
  ];

  return (
    <EditorialSheet
      courseCode="PMP 2026"
      chapterTitle="التحليل النوعي (Qualitative): ترتيب الأولويات على مصفوفة الاحتمال والأثر"
      figureCode="FIG 6.1 // PROBABILITY × IMPACT MATRIX"
      sheetLabel="PMP 6.1 // 02 / 05"
      referenceNote="PMBOK 8TH EDITION • ECO 2026"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <CartoonCharacter x={180} y={288} scale={0.96} role="pm" mood="focused" facing="right" holding="clipboard" />
          <CartoonSpeechBubble x={190} y={120} w={230} text="نرتّب المخاطر قبل حساب الفلوس!" color="#065F46" bg="#D1FAE5" />

          {/* 3x3 Risk Heatmap */}
          <g transform="translate(470, 75)" opacity={enter}>
            {cells.map((cell) => (
              <g key={`${cell.r}-${cell.c}`}>
                <rect x={cell.c * 145} y={cell.r * 85} width={135} height={75} rx={8} fill={cell.color} opacity={0.88} />
                {cell.label && (
                  <text x={cell.c * 145 + 67} y={cell.r * 85 + 44} textAnchor="middle" fill="#FFFFFF" fontSize={15} fontWeight={900} fontFamily={IBM_MONO}>
                    {cell.label}
                  </text>
                )}
              </g>
            ))}
            <text x={215} y={285} textAnchor="middle" fill="#0F172A" fontSize={15} fontWeight={900} fontFamily={IBM_MONO}>
              IMPACT (الأثر) →
            </text>
            <text x={-25} y={130} textAnchor="middle" transform="rotate(-90 -25 130)" fill="#0F172A" fontSize={15} fontWeight={900} fontFamily={IBM_MONO}>
              PROBABILITY →
            </text>
          </g>

          {/* Identification Sources */}
          <g opacity={enter}>
            <rect x={955} y={95} width={205} height={215} rx={12} fill="#0F172A" stroke={PMP_THEME.emerald} strokeWidth={2.5} />
            <text x={1057} y={132} textAnchor="middle" fill={PMP_THEME.gold} fontSize={14} fontWeight={900} fontFamily={IBM_MONO}>IDENTIFICATION</text>
            <text x={1057} y={172} textAnchor="middle" fill="#FFFFFF" fontSize={15} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>• مقابلات الخبراء</text>
            <text x={1057} y={208} textAnchor="middle" fill="#FFFFFF" fontSize={15} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>• تحليل SWOT</text>
            <text x={1057} y={244} textAnchor="middle" fill="#FFFFFF" fontSize={15} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>• قوائم الفحص</text>
            <text x={1057} y={280} textAnchor="middle" fill="#A7F3D0" fontSize={15} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>• الدروس السابقة</text>
          </g>

          <text x={600} y={425} textAnchor="middle" fill="#0F172A" fontSize={17} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            التحليل النوعي يصنّف كل المخاطر بسرعة لنركّز التحليل الكمي على الأعلى خطورة فقط
          </text>
        </svg>
      </div>
    </EditorialSheet>
  );
};
