import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { EditorialSheet } from '../../design/EditorialSheet';
import { EDITORIAL } from '../../design/tokens';

const DIMS = [
  { t: 'المالي (Financial)', d: 'تكلفة الصيانة إلى ERV ولكل وحدة منتجة', c: EDITORIAL.brandBlue },
  { t: 'العملاء (Customer)', d: 'الإتاحة التشغيلية وتلبية طلبات الإنتاج', c: EDITORIAL.emerald },
  { t: 'العمليات الداخلية', d: 'الالتزام بالجدول (90%+) والعمل الاستباقي', c: EDITORIAL.amber },
  { t: 'التعلم والنمو', d: 'ساعات التدريب وتغطية مصفوفة الجدارات', c: EDITORIAL.redline },
];

export const Ch01HookBscLens: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <EditorialSheet courseCode="CMRP 6.2" chapterTitle="بطاقة الأداء المتوازن (BSC) وأبعادها الأربعة" figureCode="FIG 6.2.1" sheetLabel="SHEET 01 / 05" referenceNote="KAPLAN & NORTON • BALANCED SCORECARD">
      <div style={{ flex: 1, width: '100%', height: '100%', padding: 28, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', direction: 'rtl' }}>
        <div>
          <div style={{ fontSize: 19, fontWeight: 800, color: EDITORIAL.redline }}>العدسة المالية الضيقة تدفع لخفض الزيوت والتدريب ثم الكوارث!</div>
          <h1 style={{ margin: '6px 0 0', fontSize: 42, fontWeight: 900, color: EDITORIAL.ink }}>الأبعاد الأربعة لبطاقة الأداء المتوازن</h1>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 18 }}>
          {DIMS.map((d, idx) => {
            const p = spring({ frame: frame - (12 + idx * 20), fps, config: { damping: 16 } });
            return (
              <div key={d.t} style={{ opacity: p, padding: 22, borderRadius: 14, backgroundColor: '#FFFFFF', border: `2px solid ${EDITORIAL.rule}`, borderTop: `6px solid ${d.c}` }}>
                <div style={{ fontSize: 23, fontWeight: 900, color: d.c }}>{d.t}</div>
                <div style={{ fontSize: 18, color: EDITORIAL.inkMuted, marginTop: 10, lineHeight: 1.55 }}>{d.d}</div>
              </div>
            );
          })}
        </div>
        <div style={{ padding: '14px 20px', borderRadius: 10, backgroundColor: EDITORIAL.emeraldSoft, fontSize: 21, fontWeight: 800, color: EDITORIAL.emerald }}>
          العلاقات السببية تصعد من الأسفل: تعلم ونمو ← عمليات داخلية ← عملاء ← نتائج مالية!
        </div>
      </div>
    </EditorialSheet>
  );
};
