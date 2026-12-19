import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ScadaFrame } from '../../design/ScadaFrame';
import { SCADA } from '../../design/tokens';

const TIERS = [
  { n: '1', t: 'الإزالة (Elimination)', d: 'إلغاء مصدر الخطر تماماً (روبوت تنظيف الخزانات)', c: SCADA.emerald },
  { n: '2', t: 'الاستبدال (Substitution)', d: 'بديل آمن كمذيب مائي بدل المذيب الكلوري السام', c: '#2DD4BF' },
  { n: '3', t: 'التحكم الهندسي (Engineering)', d: 'حواجز فيزيائية وشفاطات ومفاتيح متشابكة', c: '#38BDF8' },
  { n: '4', t: 'التحكم الإداري (Administrative)', d: 'تصاريح العمل والتدريب وتدوير الفنيين', c: SCADA.amber },
  { n: '5', t: 'مهمات الوقاية (PPE)', d: 'أضعف خط دفاع — يخفف الإصابة ولا يلغي الخطر', c: SCADA.red },
];

export const Ch02Hierarchy5Tiers: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <ScadaFrame unitCode="ISO 45001 // HIERARCHY OF CONTROLS" title="تسلسل السيطرة على المخاطر (من الأكثر فاعلية للأقل)" statusLabel="START FROM THE TOP" statusColor={SCADA.emerald} sheetLabel="SHEET 02 / 05">
      <div style={{ flex: 1, width: '100%', height: '100%', padding: 28, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 14, direction: 'rtl' }}>
        {TIERS.map((tier, idx) => {
          const p = spring({ frame: frame - (10 + idx * 18), fps, config: { damping: 16 } });
          return (
            <div key={tier.n} style={{ opacity: p, padding: '16px 24px', borderRadius: 12, backgroundColor: SCADA.panel, borderRight: `6px solid ${tier.c}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ fontSize: 23, fontWeight: 900, color: tier.c }}>{tier.n}. {tier.t}</div>
              <div style={{ fontSize: 20, color: SCADA.text }}>{tier.d}</div>
            </div>
          );
        })}
      </div>
    </ScadaFrame>
  );
};
