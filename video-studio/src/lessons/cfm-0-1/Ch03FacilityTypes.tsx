import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { EditorialSheet } from '../../design/EditorialSheet';
import { EDITORIAL } from '../../design/tokens';

const SECTORS = [
  { name: 'المباني الإدارية', priority: 'إدارة المكاتب والمساحات والإيجارات' },
  { name: 'المنشآت الصحية', priority: 'استمرارية الأنظمة الحرجة والتكييف الطبي' },
  { name: 'المصانع والإنتاج', priority: 'صيانة خطوط الإنتاج والطاقة والسلامة' },
  { name: 'التعليم والبحث', priority: 'دعم المختبرات والقاعات والحرم الجامعي' },
  { name: 'الفنادق والضيافة', priority: 'تجربة الزائر وتشغيل الأنظمة 24/7' },
  { name: 'المطارات والبنى التحتية', priority: 'استمرارية الخدمة وخطة الاستجابة الصارمة' },
];

export const Ch03FacilityTypes: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <EditorialSheet
      courseCode="CFM 0.1"
      chapterTitle="أنواع المنشآت وأولويات عمل الـ FM"
      figureCode="FIG 0.2"
      sheetLabel="SHEET 03 / 05"
      referenceNote="FACILITY SECTORS"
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
        <div>
          <h2 style={{ fontFamily: 'Cairo, sans-serif', fontSize: 38, fontWeight: 900, color: EDITORIAL.ink, margin: 0 }}>
            المبادئ واحدة... والأولويات تتغير حسب طبيعة المنشأة
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 18 }}>
          {SECTORS.map((s, idx) => {
            const sIn = spring({ frame: frame - (10 + idx * 10), fps, config: { damping: 16 } });
            return (
              <div
                key={s.name}
                style={{
                  opacity: sIn,
                  transform: `translateX(${interpolate(sIn, [0, 1], [idx % 2 === 0 ? 24 : -24, 0])}px)`,
                  backgroundColor: EDITORIAL.surface,
                  border: `1.5px solid ${EDITORIAL.rule}`,
                  borderRight: `6px solid ${idx % 2 === 0 ? EDITORIAL.brandBlue : EDITORIAL.emerald}`,
                  borderRadius: 10,
                  padding: '18px 22px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6,
                }}
              >
                <div style={{ fontFamily: 'Cairo, sans-serif', fontSize: 26, fontWeight: 800, color: EDITORIAL.ink }}>
                  {s.name}
                </div>
                <div style={{ fontFamily: 'Cairo, sans-serif', fontSize: 20, color: EDITORIAL.inkMuted }}>
                  {s.priority}
                </div>
              </div>
            );
          })}
        </div>

        <div
          style={{
            backgroundColor: EDITORIAL.emeraldSoft,
            border: `1.5px solid ${EDITORIAL.emerald}`,
            borderRadius: 8,
            padding: '12px 20px',
            fontFamily: 'Cairo, sans-serif',
            fontSize: 20,
            fontWeight: 700,
            color: EDITORIAL.ink,
          }}
        >
          القاسم المشترك في كل القطاعات: التشغيل + الصيانة + الماليات + المخاطر + الاستدامة.
        </div>
      </div>
    </EditorialSheet>
  );
};
