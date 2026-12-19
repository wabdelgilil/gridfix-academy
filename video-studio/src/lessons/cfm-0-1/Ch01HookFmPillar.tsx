import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { EditorialSheet } from '../../design/EditorialSheet';
import { EDITORIAL } from '../../design/tokens';

const PILLARS = [
  { code: '01', ar: 'المكان', en: 'Place', desc: 'المبنى والبنية التحتية والأنظمة', color: EDITORIAL.brandBlue },
  { code: '02', ar: 'الناس', en: 'People', desc: 'الموظفون والشاغلون وسلامتهم', color: EDITORIAL.emerald },
  { code: '03', ar: 'الأعمال', en: 'Process', desc: 'دعم النشاط الأساسي للمنظمة', color: EDITORIAL.amber },
  { code: '04', ar: 'التقنية', en: 'Technology', desc: 'CMMS وBMS والبيانات الذكية', color: EDITORIAL.redline },
];

export const Ch01HookFmPillar: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerIn = spring({ frame, fps, config: { damping: 18 } });

  return (
    <EditorialSheet
      courseCode="CFM 0.1"
      chapterTitle="مقدمة في إدارة المنشآت — ركائز ISO 41001 وIFMA"
      figureCode="FIG 0.1"
      sheetLabel="SHEET 01 / 05"
      referenceNote="IFMA // ISO 41001"
    >
      <div
        dir="rtl"
        style={{
          flex: 1,
          width: '100%',
          height: '100%',
          padding: 28,
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ opacity: headerIn, transform: `translateY(${interpolate(headerIn, [0, 1], [16, 0])}px)` }}>
          <div style={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: 18, color: EDITORIAL.brandBlue, fontWeight: 700 }}>
            FACILITY MANAGEMENT // CORE DEFINITION
          </div>
          <h2 style={{ fontFamily: 'Cairo, sans-serif', fontSize: 44, fontWeight: 900, color: EDITORIAL.ink, margin: '8px 0 0' }}>
            أربع ركائز تحرّك كل منشأة ناجحة
          </h2>
          <p style={{ fontFamily: 'Cairo, sans-serif', fontSize: 22, color: EDITORIAL.inkMuted, margin: '6px 0 0' }}>
            إدارة المنشآت ليست مجرد صيانة؛ إنها تنسيق المكان والناس والأعمال عبر التقنية.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20 }}>
          {PILLARS.map((p, idx) => {
            const pIn = spring({ frame: frame - (15 + idx * 14), fps, config: { damping: 16 } });
            return (
              <div
                key={p.code}
                style={{
                  opacity: pIn,
                  transform: `translateY(${interpolate(pIn, [0, 1], [28, 0])}px)`,
                  backgroundColor: EDITORIAL.surface,
                  border: `2px solid ${EDITORIAL.rule}`,
                  borderTop: `8px solid ${p.color}`,
                  borderRadius: 12,
                  padding: 22,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: 16, fontWeight: 700, color: p.color }}>
                    PILLAR {p.code}
                  </span>
                  <span style={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: 15, color: EDITORIAL.inkMuted }}>
                    {p.en}
                  </span>
                </div>
                <div style={{ fontFamily: 'Cairo, sans-serif', fontSize: 32, fontWeight: 800, color: EDITORIAL.ink }}>
                  {p.ar}
                </div>
                <div style={{ fontFamily: 'Cairo, sans-serif', fontSize: 20, color: EDITORIAL.inkMuted, lineHeight: 1.5 }}>
                  {p.desc}
                </div>
              </div>
            );
          })}
        </div>

        <div
          style={{
            backgroundColor: EDITORIAL.brandBlueSoft,
            border: `1.5px solid ${EDITORIAL.brandBlue}`,
            borderRadius: 10,
            padding: '14px 22px',
            fontFamily: 'Cairo, sans-serif',
            fontSize: 22,
            fontWeight: 700,
            color: EDITORIAL.ink,
            textAlign: 'center',
          }}
        >
          القاعدة الذهبية: الـ FM هو إدارة كل ما يخص المكان الذي تُنجز فيه الأعمال، لتعمل الأعمال بأفضل شكل.
        </div>
      </div>
    </EditorialSheet>
  );
};
