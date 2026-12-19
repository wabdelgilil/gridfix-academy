import React from 'react';
import { EditorialSheet } from '../../design/EditorialSheet';
import { EDITORIAL, IBM_MONO } from '../../design/tokens';

export const Ch02ThreeFactorsCalc: React.FC<{ subBeats?: Record<string, number> }> = () => {
  return (
    <EditorialSheet
      courseCode="CMRP 3.2"
      chapterTitle="مثال الوردية المحسوب: 480 دقيقة ← 63.3% OEE"
      figureCode="FIG 3.2.2"
      sheetLabel="SHEET 02 / 05"
      referenceNote="SHIFT CALCULATION // 8-HR PACKAGING"
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr 1fr',
          flex: 1,
          width: '100%',
          height: '100%',
          padding: 28,
          boxSizing: 'border-box',
          gap: 24,
        }}
      >
        <div
          style={{
            backgroundColor: '#FFFFFF',
            border: `2px solid ${EDITORIAL.brandBlue}`,
            borderRadius: 12,
            padding: 28,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div style={{ fontFamily: IBM_MONO, fontSize: 15, color: EDITORIAL.brandBlue, fontWeight: 700 }}>
              1. AVAILABILITY (الإتاحة)
            </div>
            <h2 style={{ margin: '10px 0 8px', fontSize: 28, fontWeight: 800 }}>
              360 ÷ 450 دقيقة مخططة
            </h2>
            <p style={{ margin: 0, fontSize: 20, color: EDITORIAL.inkMuted }}>
              استبعاد 30 دقيقة غداء + خصم 90 دقيقة أعطال وضبط.
            </p>
          </div>
          <div style={{ fontFamily: IBM_MONO, fontSize: 54, fontWeight: 900, color: EDITORIAL.brandBlue }}>
            80.0%
          </div>
        </div>

        <div
          style={{
            backgroundColor: '#FFFFFF',
            border: `2px solid ${EDITORIAL.amber}`,
            borderRadius: 12,
            padding: 28,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div style={{ fontFamily: IBM_MONO, fontSize: 15, color: EDITORIAL.amber, fontWeight: 700 }}>
              2. PERFORMANCE (الأداء)
            </div>
            <h2 style={{ margin: '10px 0 8px', fontSize: 28, fontWeight: 800 }}>
              600 ÷ 720 قطعة نظرية
            </h2>
            <p style={{ margin: 0, fontSize: 20, color: EDITORIAL.inkMuted }}>
              السرعة القياسية قطعتان/دقيقة × 360 دقيقة = 720.
            </p>
          </div>
          <div style={{ fontFamily: IBM_MONO, fontSize: 54, fontWeight: 900, color: EDITORIAL.amber }}>
            83.3%
          </div>
        </div>

        <div
          style={{
            backgroundColor: '#FFFFFF',
            border: `2px solid ${EDITORIAL.emerald}`,
            borderRadius: 12,
            padding: 28,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div style={{ fontFamily: IBM_MONO, fontSize: 15, color: EDITORIAL.emerald, fontWeight: 700 }}>
              3. QUALITY (الجودة)
            </div>
            <h2 style={{ margin: '10px 0 8px', fontSize: 28, fontWeight: 800 }}>
              570 سليمة ÷ 600 منتجة
            </h2>
            <p style={{ margin: 0, fontSize: 20, color: EDITORIAL.inkMuted }}>
              خصم 30 قطعة معيبة → OEE الإجمالي = 63.3%!
            </p>
          </div>
          <div style={{ fontFamily: IBM_MONO, fontSize: 54, fontWeight: 900, color: EDITORIAL.emerald }}>
            95.0%
          </div>
        </div>
      </div>
    </EditorialSheet>
  );
};
