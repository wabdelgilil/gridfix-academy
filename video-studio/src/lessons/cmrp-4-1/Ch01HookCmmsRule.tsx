import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { EditorialSheet } from '../../design/EditorialSheet';
import { EDITORIAL, IBM_MONO } from '../../design/tokens';

export const Ch01HookCmmsRule: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const leftIn = spring({ frame: frame - 8, fps, config: { damping: 18 } });
  const rightIn = spring({ frame: frame - 28, fps, config: { damping: 18 } });

  return (
    <EditorialSheet
      courseCode="CMRP 4.1"
      chapterTitle="إدارة الأعمال (27% من الامتحان) والقاعدة الذهبية للـ CMMS"
      figureCode="FIG 4.1.1"
      sheetLabel="SHEET 01 / 05"
      referenceNote="SMRP PILLAR 5 • WORK MANAGEMENT"
    >
      <div
        style={{
          flex: 1,
          width: '100%',
          height: '100%',
          padding: 28,
          boxSizing: 'border-box',
          display: 'grid',
          gridTemplateColumns: '1.1fr 0.9fr',
          gap: 32,
          alignItems: 'center',
          direction: 'rtl',
        }}
      >
        <div
          style={{
            opacity: leftIn,
            transform: `translateY(${(1 - leftIn) * 18}px)`,
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
          }}
        >
          <div
            style={{
              display: 'inline-block',
              alignSelf: 'flex-start',
              padding: '6px 14px',
              borderRadius: 6,
              backgroundColor: EDITORIAL.redlineSoft,
              border: `1px solid ${EDITORIAL.redline}`,
              color: EDITORIAL.redline,
              fontWeight: 800,
              fontSize: 17,
            }}
          >
            أكبر ركن في امتحان CMRP (~30 سؤالاً / 27%)
          </div>

          <h1 style={{ margin: 0, fontSize: 48, lineHeight: 1.2, fontWeight: 900, color: EDITORIAL.ink }}>
            أي صيانة بدون أمر شغل…
            <br />
            <span style={{ color: EDITORIAL.redline }}>لم تحدث في سجلات المصنع!</span>
          </h1>

          <p style={{ margin: 0, fontSize: 24, lineHeight: 1.65, color: EDITORIAL.inkMuted }}>
            بدون أمر شغل مسجل في <strong>CMMS</strong> يضيع تاريخ الأصل وتكلفته الحقيقية، ويستحيل حساب <strong>MTBF</strong> و<strong>MTTR</strong> بدقة.
          </p>
        </div>

        <div
          style={{
            opacity: rightIn,
            transform: `translateY(${(1 - rightIn) * 20}px)`,
            backgroundColor: '#FFFFFF',
            borderRadius: 16,
            border: `2px solid ${EDITORIAL.rule}`,
            padding: 28,
            display: 'flex',
            flexDirection: 'column',
            gap: 18,
          }}
        >
          <div style={{ fontFamily: IBM_MONO, fontSize: 16, fontWeight: 800, color: EDITORIAL.brandBlue }}>
            WORK REQUEST vs WORK ORDER
          </div>

          <div style={{ padding: 18, borderRadius: 12, backgroundColor: EDITORIAL.surface, border: `1px solid ${EDITORIAL.rule}` }}>
            <div style={{ fontSize: 22, fontWeight: 900, color: EDITORIAL.ink }}>طلب العمل (Work Request)</div>
            <div style={{ fontSize: 18, color: EDITORIAL.inkMuted, marginTop: 4 }}>
              إشعار مبدئي غير معتمد يصف الأعراض ورقم الأصل.
            </div>
          </div>

          <div style={{ padding: 18, borderRadius: 12, backgroundColor: EDITORIAL.emeraldSoft, border: `1.5px solid ${EDITORIAL.emerald}` }}>
            <div style={{ fontSize: 22, fontWeight: 900, color: EDITORIAL.emerald }}>أمر الشغل (Work Order)</div>
            <div style={{ fontSize: 18, color: EDITORIAL.ink, marginTop: 4 }}>
              وثيقة رسمية معتمدة وممولة تخضع للتخطيط والجدولة والتنفيذ.
            </div>
          </div>
        </div>
      </div>
    </EditorialSheet>
  );
};
