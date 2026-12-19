import React from 'react';
import { EditorialSheet } from '../../design/EditorialSheet';
import { EDITORIAL, IBM_MONO } from '../../design/tokens';

export const Ch05NonBottleneckTrap: React.FC<{ subBeats?: Record<string, number> }> = () => {
  return (
    <EditorialSheet
      courseCode="CMRP 3.1"
      chapterTitle="فخ الكفاءة 100% للمحطات غير الخانقة"
      figureCode="FIG 3.1.5"
      sheetLabel="SHEET 05 / 06"
      referenceNote="LOCAL OPTIMUM TRAP // WIP FREEZE"
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          flex: 1,
          width: '100%',
          height: '100%',
          padding: 28,
          boxSizing: 'border-box',
          gap: 28,
        }}
      >
        <div
          style={{
            backgroundColor: '#FFF5F5',
            border: `2px solid ${EDITORIAL.redline}`,
            borderRadius: 12,
            padding: 32,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div style={{ fontFamily: IBM_MONO, fontSize: 15, color: EDITORIAL.redline, fontWeight: 700 }}>
              MYTH // 100% LOCAL EFFICIENCY
            </div>
            <h2 style={{ margin: '12px 0 12px', fontSize: 32, fontWeight: 800 }}>
              تشغيل كل محطة بأقصى سرعة فردية
            </h2>
            <p style={{ margin: 0, fontSize: 22, color: EDITORIAL.inkMuted, lineHeight: 1.6 }}>
              تشغيل الغسيل أسرع من التعبئة يكدّس مخزون تحت التشغيل (WIP)، يجمد السيولة، ويرفع
              التلف دون زيادة المبيعات بريال واحد!
            </p>
          </div>
          <div style={{ fontFamily: IBM_MONO, fontSize: 24, fontWeight: 900, color: EDITORIAL.redline }}>
            LOCAL OPTIMUM ≠ GLOBAL PROFIT
          </div>
        </div>

        <div
          style={{
            backgroundColor: '#ECFDF5',
            border: `2px solid ${EDITORIAL.emerald}`,
            borderRadius: 12,
            padding: 32,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div style={{ fontFamily: IBM_MONO, fontSize: 15, color: EDITORIAL.emerald, fontWeight: 700 }}>
              SMART PM SCHEDULING
            </div>
            <h2 style={{ margin: '12px 0 12px', fontSize: 32, fontWeight: 800 }}>
              إيقاف المحطات غير الخانقة للصيانة الوقائية
            </h2>
            <p style={{ margin: 0, fontSize: 22, color: EDITORIAL.inkMuted, lineHeight: 1.6 }}>
              يمكن إيقاف الغسيل أو التغطية للصيانة المجدولة بدون خسارة دولار واحد، بشرط وجود مخزن
              مؤقت يحمي التعبئة!
            </p>
          </div>
          <div style={{ fontFamily: IBM_MONO, fontSize: 24, fontWeight: 900, color: EDITORIAL.emerald }}>
            ZERO THROUGHPUT LOSS
          </div>
        </div>
      </div>
    </EditorialSheet>
  );
};
