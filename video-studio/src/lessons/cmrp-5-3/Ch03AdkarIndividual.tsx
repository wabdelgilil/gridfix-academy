import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { EditorialSheet } from '../../design/EditorialSheet';
import { EDITORIAL } from '../../design/tokens';

const ADKAR = [
  { c: 'A', t: 'الوعي (Awareness)', d: 'فهم أسباب التغيير' },
  { c: 'D', t: 'الرغبة (Desire)', d: 'المصلحة الشخصية للموظف' },
  { c: 'K', t: 'المعرفة (Knowledge)', d: 'كيف نستخدم الأدوات' },
  { c: 'A', t: 'القدرة (Ability)', d: 'تطبيق عملي بلا خوف' },
  { c: 'R', t: 'التعزيز (Reinforcement)', d: 'مكافأة لمنع الانتكاس' },
];

export const Ch03AdkarIndividual: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <EditorialSheet courseCode="CMRP 5.3" chapterTitle="نموذج أدكار (ADKAR) لتشخيص مقاومة الأفراد" figureCode="FIG 5.3.2" sheetLabel="SHEET 03 / 05" referenceNote="INDIVIDUAL CHANGE • ADKAR">
      <div style={{ flex: 1, width: '100%', height: '100%', padding: 28, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', direction: 'rtl' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 16 }}>
          {ADKAR.map((a, idx) => {
            const p = spring({ frame: frame - (12 + idx * 18), fps, config: { damping: 16 } });
            return (
              <div key={a.t} style={{ opacity: p, padding: 20, borderRadius: 14, backgroundColor: '#FFFFFF', border: `2px solid ${EDITORIAL.rule}`, borderTop: `6px solid ${EDITORIAL.brandBlue}` }}>
                <div style={{ fontFamily: 'monospace', fontSize: 36, fontWeight: 900, color: EDITORIAL.brandBlue }}>{a.c}</div>
                <div style={{ fontSize: 21, fontWeight: 900, color: EDITORIAL.ink, marginTop: 8 }}>{a.t}</div>
                <div style={{ fontSize: 17, color: EDITORIAL.inkMuted, marginTop: 6 }}>{a.d}</div>
              </div>
            );
          })}
        </div>
        <div style={{ padding: '18px 24px', borderRadius: 12, backgroundColor: EDITORIAL.emeraldSoft, border: `1.5px solid ${EDITORIAL.emerald}`, fontSize: 21, fontWeight: 800, color: EDITORIAL.ink }}>
          تشخيص قيادي: رفض الفني الخبير للتابلت سببه غالباً نقص المعرفة أو القدرة لا التمرد — والحل تدريب فردي صبور يحفظ الكرامة!
        </div>
      </div>
    </EditorialSheet>
  );
};
