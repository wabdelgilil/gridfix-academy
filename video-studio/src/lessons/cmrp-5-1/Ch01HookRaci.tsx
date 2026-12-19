import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { EditorialSheet } from '../../design/EditorialSheet';
import { EDITORIAL } from '../../design/tokens';

const ROLES = [
  { code: 'R', title: 'المنفذ (Responsible)', desc: 'يقوم بالعمل بيده — يجوز تعدده', color: EDITORIAL.brandBlue },
  { code: 'A', title: 'المساءل (Accountable)', desc: 'صاحب القرار النهائي — واحد فقط!', color: EDITORIAL.redline },
  { code: 'C', title: 'المستشار (Consulted)', desc: 'خبير يُستشار باتجاهين قبل القرار', color: EDITORIAL.amber },
  { code: 'I', title: 'المبلَّغ (Informed)', desc: 'يُشعَر بالنتيجة باتجاه واحد بعد التنفيذ', color: EDITORIAL.emerald },
];

export const Ch01HookRaci: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <EditorialSheet
      courseCode="CMRP 5.1"
      chapterTitle="مصفوفة المسؤوليات RACI وقاعدة المساءل الواحد"
      figureCode="FIG 5.1.1"
      sheetLabel="SHEET 01 / 05"
      referenceNote="GOVERNANCE • SINGLE ACCOUNTABLE RULE"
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
        <div>
          <div style={{ fontSize: 19, fontWeight: 800, color: EDITORIAL.redline }}>
            عندما يكون الجميع مسؤولين… فلا أحد مسؤول فعلياً!
          </div>
          <h1 style={{ margin: '6px 0 0', fontSize: 42, fontWeight: 900, color: EDITORIAL.ink }}>
            أقوى أداة لحسم تداخل الاختصاصات: مصفوفة RACI
          </h1>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 18 }}>
          {ROLES.map((r, idx) => {
            const p = spring({ frame: frame - (15 + idx * 20), fps, config: { damping: 16 } });
            return (
              <div
                key={r.code}
                style={{
                  opacity: p,
                  padding: 22,
                  borderRadius: 14,
                  backgroundColor: '#FFFFFF',
                  border: `2px solid ${EDITORIAL.rule}`,
                  borderTop: `6px solid ${r.color}`,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                }}
              >
                <div style={{ fontFamily: 'monospace', fontSize: 42, fontWeight: 900, color: r.color }}>{r.code}</div>
                <div style={{ fontSize: 22, fontWeight: 900, color: EDITORIAL.ink }}>{r.title}</div>
                <div style={{ fontSize: 18, color: EDITORIAL.inkMuted, lineHeight: 1.5 }}>{r.desc}</div>
              </div>
            );
          })}
        </div>

        <div style={{ padding: '14px 20px', borderRadius: 10, backgroundColor: EDITORIAL.redlineSoft, fontSize: 21, fontWeight: 800, color: EDITORIAL.redline }}>
          قاعدة المساءل الواحد: وجود حرفَي (A) أو أكثر في سطر واحد خطأ فادح في الحوكمة!
        </div>
      </div>
    </EditorialSheet>
  );
};
