import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { EditorialSheet } from '../../design/EditorialSheet';
import { EDITORIAL } from '../../design/tokens';

export const Ch01HookEhsSummit: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - 8, fps, config: { damping: 17 } });

  return (
    <EditorialSheet courseCode="CMRP 6.3" chapterTitle="سلامة الأصول والأرواح: السيطرة من القمة لا من القاع" figureCode="FIG 6.3.1" sheetLabel="SHEET 01 / 05" referenceNote="ISO 45001 & OSHA 1910.119">
      <div style={{ flex: 1, width: '100%', height: '100%', padding: 28, boxSizing: 'border-box', display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: 32, alignItems: 'center', direction: 'rtl' }}>
        <div style={{ opacity: p, display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ display: 'inline-block', alignSelf: 'flex-start', padding: '6px 14px', borderRadius: 6, backgroundColor: EDITORIAL.redlineSoft, color: EDITORIAL.redline, fontWeight: 800, fontSize: 17 }}>
            موثوقية الأصول خط الدفاع الأول عن الأرواح
          </div>
          <h1 style={{ margin: 0, fontSize: 44, lineHeight: 1.25, fontWeight: 900, color: EDITORIAL.ink }}>
            صمام أمان مهمل أو تعديل مستعجل…
            <br />
            <span style={{ color: EDITORIAL.redline }}>قد يتحول إلى كارثة تدمر المصنع!</span>
          </h1>
          <p style={{ margin: 0, fontSize: 23, lineHeight: 1.65, color: EDITORIAL.inkMuted }}>
            الخطأ الأشهر هو البدء من قاع الهرم بتوزيع مهمات الوقاية (PPE) بدلاً من إزالة الخطر أو عزله هندسياً.
          </p>
        </div>
        <div style={{ opacity: p, backgroundColor: '#FFFFFF', borderRadius: 16, border: `2px solid ${EDITORIAL.rule}`, padding: 28, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ padding: 16, borderRadius: 12, backgroundColor: EDITORIAL.emeraldSoft, fontSize: 21, fontWeight: 900, color: EDITORIAL.emerald }}>1. قمة الهرم: الإزالة والاستبدال والتحكم الهندسي</div>
          <div style={{ padding: 16, borderRadius: 12, backgroundColor: EDITORIAL.redlineSoft, fontSize: 21, fontWeight: 800, color: EDITORIAL.redline }}>2. قاع الهرم: مهمات الوقاية (PPE) خط الدفاع الأخير</div>
        </div>
      </div>
    </EditorialSheet>
  );
};
