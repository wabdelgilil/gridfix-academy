import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { EditorialSheet } from '../../design/EditorialSheet';
import { EDITORIAL, IBM_MONO } from '../../design/tokens';

export const Ch03PlannerVsScheduler: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const p1 = spring({ frame: frame - 10, fps, config: { damping: 17 } });
  const p2 = spring({ frame: frame - 55, fps, config: { damping: 17 } });

  return (
    <EditorialSheet
      courseCode="CMRP 4.1"
      chapterTitle="الفصل الحاسم: المخطط (Planner) مقابل المجدول (Scheduler)"
      figureCode="FIG 4.1.2"
      sheetLabel="SHEET 03 / 05"
      referenceNote="DOC PALMER • PLANNING VS SCHEDULING"
    >
      <div
        style={{
          flex: 1,
          width: '100%',
          height: '100%',
          padding: 28,
          boxSizing: 'border-box',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 28,
          alignItems: 'stretch',
          direction: 'rtl',
        }}
      >
        <div
          style={{
            opacity: p1,
            transform: `translateY(${(1 - p1) * 20}px)`,
            backgroundColor: '#FFFFFF',
            borderRadius: 16,
            border: `2.5px solid ${EDITORIAL.brandBlue}`,
            padding: 30,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div style={{ fontFamily: IBM_MONO, fontSize: 16, fontWeight: 800, color: EDITORIAL.brandBlue }}>
              PLANNER // WHAT & HOW
            </div>
            <h2 style={{ margin: '8px 0 12px', fontSize: 38, fontWeight: 900, color: EDITORIAL.ink }}>
              مخطط الصيانة (Planner)
            </h2>
            <div style={{ fontSize: 24, fontWeight: 800, color: EDITORIAL.brandBlue, marginBottom: 16 }}>
              يجيب عن: ماذا وكيف؟ (المستقبل الفني)
            </div>
            <ul style={{ margin: 0, paddingRight: 22, fontSize: 22, lineHeight: 1.75, color: EDITORIAL.inkMuted }}>
              <li>يزور الموقع ويحدد خطوات العمل الفنية</li>
              <li>يحدد المهارات والأدوات والتصاريح المطلوبة</li>
              <li>يحجز قطع الغيار قبل بدء التنفيذ</li>
            </ul>
          </div>
          <div style={{ padding: 14, borderRadius: 10, backgroundColor: EDITORIAL.brandBlueSoft, fontSize: 19, fontWeight: 800, color: EDITORIAL.ink }}>
            قاعدة: لا يطارد طوارئ اليوم ولا يوزع أسماء الفنيين!
          </div>
        </div>

        <div
          style={{
            opacity: p2,
            transform: `translateY(${(1 - p2) * 20}px)`,
            backgroundColor: '#FFFFFF',
            borderRadius: 16,
            border: `2.5px solid ${EDITORIAL.emerald}`,
            padding: 30,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div style={{ fontFamily: IBM_MONO, fontSize: 16, fontWeight: 800, color: EDITORIAL.emerald }}>
              SCHEDULER // WHEN & WHO
            </div>
            <h2 style={{ margin: '8px 0 12px', fontSize: 38, fontWeight: 900, color: EDITORIAL.ink }}>
              منسق الجدولة (Scheduler)
            </h2>
            <div style={{ fontSize: 24, fontWeight: 800, color: EDITORIAL.emerald, marginBottom: 16 }}>
              يجيب عن: متى ومن؟ (الأسبوع الحالي)
            </div>
            <ul style={{ margin: 0, paddingRight: 22, fontSize: 22, lineHeight: 1.75, color: EDITORIAL.inkMuted }}>
              <li>يجتمع أسبوعياً مع الإنتاج لحجز نافذة المعدة</li>
              <li>يطابق ساعات الفنيين المتاحة مع الأعمال الجاهزة</li>
              <li>يُصدر الجدول الأسبوعي المعتمد للتنفيذ</li>
            </ul>
          </div>
          <div style={{ padding: 14, borderRadius: 10, backgroundColor: EDITORIAL.emeraldSoft, fontSize: 19, fontWeight: 800, color: EDITORIAL.ink }}>
            الخلط بين المخطط والمجدول فخ شهير في امتحان CMRP!
          </div>
        </div>
      </div>
    </EditorialSheet>
  );
};
