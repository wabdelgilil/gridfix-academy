import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { EditorialSheet } from '../../design/EditorialSheet';
import { EDITORIAL, IBM_MONO } from '../../design/tokens';

export const Ch01HookWrenchTime: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p1 = spring({ frame: frame - 8, fps, config: { damping: 17 } });
  const p2 = spring({ frame: frame - 40, fps, config: { damping: 17 } });

  return (
    <EditorialSheet
      courseCode="CMRP 4.3"
      chapterTitle="معدل العمل المباشر (Wrench Time) من 30% إلى +55%"
      figureCode="FIG 4.3.1"
      sheetLabel="SHEET 01 / 05"
      referenceNote="SMRP WRENCH TIME BENCHMARK"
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
        <div style={{ opacity: p1, display: 'flex', flexDirection: 'column', gap: 18 }}>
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
            أين يضيع وقت الفني في الصيانة؟
          </div>
          <h1 style={{ margin: 0, fontSize: 48, lineHeight: 1.2, fontWeight: 900, color: EDITORIAL.ink }}>
            25–35% فقط عمل مباشر…
            <br />
            <span style={{ color: EDITORIAL.brandBlue }}>والباقي انتظار قطع وتصاريح!</span>
          </h1>
          <p style={{ margin: 0, fontSize: 24, lineHeight: 1.65, color: EDITORIAL.inkMuted }}>
            التخطيط الاحترافي هو الرافعة التي تضاعف إنتاجية الفريق وترفع <strong>Wrench Time</strong> فوق <strong>55%</strong>.
          </p>
        </div>

        <div
          style={{
            opacity: p2,
            backgroundColor: '#FFFFFF',
            borderRadius: 16,
            border: `2px solid ${EDITORIAL.rule}`,
            padding: 28,
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
          }}
        >
          <div style={{ fontFamily: IBM_MONO, fontSize: 16, fontWeight: 800, color: EDITORIAL.brandBlue }}>
            WRENCH TIME COMPARISON
          </div>
          <div style={{ padding: 18, borderRadius: 12, backgroundColor: EDITORIAL.redlineSoft }}>
            <div style={{ fontSize: 20, fontWeight: 800, color: EDITORIAL.redline }}>بدون تخطيط مسبق</div>
            <div style={{ fontFamily: IBM_MONO, fontSize: 36, fontWeight: 900, color: EDITORIAL.redline }}>25% – 35%</div>
          </div>
          <div style={{ padding: 18, borderRadius: 12, backgroundColor: EDITORIAL.emeraldSoft }}>
            <div style={{ fontSize: 20, fontWeight: 800, color: EDITORIAL.emerald }}>بحزمة عمل مكتملة (RTS)</div>
            <div style={{ fontFamily: IBM_MONO, fontSize: 36, fontWeight: 900, color: EDITORIAL.emerald }}>55%+</div>
          </div>
        </div>
      </div>
    </EditorialSheet>
  );
};
