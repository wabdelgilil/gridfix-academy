import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { EditorialSheet } from '../../design/EditorialSheet';
import { EDITORIAL } from '../../design/tokens';

const ITEMS = [
  { num: '01', title: 'الإجراءات القياسية (SOPs)', detail: 'خطوات دقيقة بخلوصات ومعايير قبول', delay: 10 },
  { num: '02', title: 'السلامة والتصاريح (LOTO)', detail: 'نقاط عزل الطاقة وتصاريح العمل جاهزة', delay: 35 },
  { num: '03', title: 'تجميع القطع (Kitting)', detail: 'محجوزة ومجمعة فعلياً في صندوق المهمة', delay: 60 },
  { num: '04', title: 'الأدوات والرفع الخاصة', detail: 'محاذاة ليزر ومفاتيح عزم وأوناش', delay: 85 },
  { num: '05', title: 'تقدير الساعات والحرف', detail: 'ميكانيكا وكهرباء وأجهزة بدقة', delay: 110 },
  { num: '06', title: 'الرسومات الهندسية', detail: 'مقاطع تجميع وجداول عزوم الربط', delay: 135 },
];

export const Ch03SixJobPackageItems: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <EditorialSheet
      courseCode="CMRP 4.3"
      chapterTitle="المكونات الستة الإلزامية لحزمة العمل (RTS)"
      figureCode="FIG 4.3.2"
      sheetLabel="SHEET 03 / 05"
      referenceNote="READY TO SCHEDULE (RTS) JOB PACKAGE"
    >
      <div
        style={{
          flex: 1,
          width: '100%',
          height: '100%',
          padding: 28,
          boxSizing: 'border-box',
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gridTemplateRows: 'repeat(2, 1fr)',
          gap: 20,
          direction: 'rtl',
        }}
      >
        {ITEMS.map((item) => {
          const p = spring({ frame: frame - item.delay, fps, config: { damping: 16 } });
          return (
            <div
              key={item.num}
              style={{
                opacity: p,
                transform: `translateY(${(1 - p) * 18}px)`,
                padding: 22,
                borderRadius: 14,
                backgroundColor: '#FFFFFF',
                border: `2px solid ${EDITORIAL.rule}`,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ fontFamily: 'monospace', fontSize: 30, fontWeight: 900, color: EDITORIAL.brandBlue }}>
                {item.num}
              </div>
              <div>
                <div style={{ fontSize: 24, fontWeight: 900, color: EDITORIAL.ink }}>{item.title}</div>
                <div style={{ fontSize: 18, color: EDITORIAL.inkMuted, marginTop: 6, lineHeight: 1.5 }}>
                  {item.detail}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </EditorialSheet>
  );
};
