import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { EditorialSheet } from '../../design/EditorialSheet';
import { EDITORIAL, IBM_MONO } from '../../design/tokens';

export const Ch01HookFourKpis: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - 8, fps, config: { damping: 17 } });

  const cards = [
    { val: '55%–65%', label: 'زمن المفتاح (Wrench Time)', color: EDITORIAL.brandBlue },
    { val: '95%–99%', label: 'الالتزام الوقائي (PM)', color: EDITORIAL.emerald },
    { val: '80%–85%', label: 'الالتزام بالجدول', color: EDITORIAL.amber },
    { val: '5%–10%', label: 'العمل الإضافي (Overtime)', color: EDITORIAL.redline },
  ];

  return (
    <EditorialSheet
      courseCode="CMRP 4.5"
      chapterTitle="مؤشرات إدارة الأعمال وحدود النخبة الأربعة"
      figureCode="FIG 4.5.1"
      sheetLabel="SHEET 01 / 05"
      referenceNote="SMRP PILLAR 5 • WORK MANAGEMENT KPIs"
    >
      <div
        style={{
          flex: 1,
          width: '100%',
          height: '100%',
          padding: 28,
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          direction: 'rtl',
        }}
      >
        <div style={{ opacity: p }}>
          <div style={{ fontSize: 19, fontWeight: 800, color: EDITORIAL.brandBlue }}>
            تُقاس جودة إدارة الأعمال بالأرقام لا بالانطباعات
          </div>
          <h1 style={{ margin: '6px 0 0', fontSize: 44, fontWeight: 900, color: EDITORIAL.ink }}>
            أربعة مؤشرات تحسم هل المصنع مخطط أم تفاعلي
          </h1>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20 }}>
          {cards.map((c, idx) => {
            const cp = spring({ frame: frame - (20 + idx * 20), fps, config: { damping: 16 } });
            return (
              <div
                key={c.label}
                style={{
                  opacity: cp,
                  padding: 24,
                  borderRadius: 16,
                  backgroundColor: '#FFFFFF',
                  border: `2px solid ${EDITORIAL.rule}`,
                  borderTop: `6px solid ${c.color}`,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 12,
                }}
              >
                <div style={{ fontFamily: IBM_MONO, fontSize: 34, fontWeight: 900, color: c.color }}>{c.val}</div>
                <div style={{ fontSize: 22, fontWeight: 800, color: EDITORIAL.ink }}>{c.label}</div>
              </div>
            );
          })}
        </div>

        <div style={{ fontSize: 22, fontWeight: 700, color: EDITORIAL.inkMuted }}>
          احفظ هذه الأرقام الأربعة — امتحان CMRP يسأل عنها مباشرة!
        </div>
      </div>
    </EditorialSheet>
  );
};
