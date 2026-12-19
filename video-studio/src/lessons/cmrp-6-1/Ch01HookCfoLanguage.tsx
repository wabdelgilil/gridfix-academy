import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { EditorialSheet } from '../../design/EditorialSheet';
import { EDITORIAL } from '../../design/tokens';

export const Ch01HookCfoLanguage: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - 8, fps, config: { damping: 17 } });

  return (
    <EditorialSheet courseCode="CMRP 6.1" chapterTitle="لغة الإدارة العليا: الصيانة محرك قيمة لا مركز تكلفة" figureCode="FIG 6.1.1" sheetLabel="SHEET 01 / 05" referenceNote="ISO 55000 • VALUE DRIVER">
      <div style={{ flex: 1, width: '100%', height: '100%', padding: 28, boxSizing: 'border-box', display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: 32, alignItems: 'center', direction: 'rtl' }}>
        <div style={{ opacity: p, display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ display: 'inline-block', alignSelf: 'flex-start', padding: '6px 14px', borderRadius: 6, backgroundColor: EDITORIAL.brandBlueSoft, color: EDITORIAL.brandBlue, fontWeight: 800, fontSize: 17 }}>
            لغة المال والأعمال (ISO 55000)
          </div>
          <h1 style={{ margin: 0, fontSize: 44, lineHeight: 1.25, fontWeight: 900, color: EDITORIAL.ink }}>
            المدير المالي لا يشتري «موثوقية»…
            <br />
            <span style={{ color: EDITORIAL.emerald }}>بل يشتري عائداً ومخاطرة أقل!</span>
          </h1>
          <p style={{ margin: 0, fontSize: 23, lineHeight: 1.65, color: EDITORIAL.inkMuted }}>
            خفض الميزانية 25% قد يرفع التوقفات غير المخططة 40% فتخسر الشركة أضعاف ما وفرته ظاهرياً.
          </p>
        </div>
        <div style={{ opacity: p, backgroundColor: '#FFFFFF', borderRadius: 16, border: `2px solid ${EDITORIAL.rule}`, padding: 28, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ padding: 18, borderRadius: 12, backgroundColor: EDITORIAL.redlineSoft, fontSize: 21, fontWeight: 800, color: EDITORIAL.redline }}>❌ Cost Center: بالوعة مصروفات</div>
          <div style={{ padding: 18, borderRadius: 12, backgroundColor: EDITORIAL.emeraldSoft, fontSize: 21, fontWeight: 900, color: EDITORIAL.emerald }}>✅ Value Driver: كل ساعة إتاحة = أرباح</div>
        </div>
      </div>
    </EditorialSheet>
  );
};
